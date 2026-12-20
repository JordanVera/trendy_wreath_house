import { randomBytes } from "node:crypto";
import { headers } from "next/headers";
import type Stripe from "stripe";
import { courseById, courseByPriceId, courses, priceIdFor, type Course } from "@/data/courses";
import { getStripe } from "@/lib/stripe";

const letters = "abcdefghijklmnopqrstuvwxyz";

export type CourseOffer = {
  id: string;
  title: string;
  kicker: string;
  summary: string;
  details: readonly string[];
  image: string;
  alt: string;
  objectPosition?: string;
  billing: Course["billing"];
  duration?: string;
  featured?: boolean;
  purchasable: boolean;
  priceLabel: string | null;
};

export type CheckoutConfirmation = {
  title: string;
  paid: boolean;
};

function integrationIdentifier() {
  const bytes = randomBytes(8);
  let suffix = "";
  for (const byte of bytes) suffix += letters[byte % letters.length];
  return `wreath_courses_${suffix}`;
}

function formatPrice(price: Stripe.Price): string | null {
  if (price.unit_amount == null) return null;
  const amount = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: price.currency,
    maximumFractionDigits: price.unit_amount % 100 === 0 ? 0 : 2,
  }).format(price.unit_amount / 100);
  if (!price.recurring) return amount;
  const interval = price.recurring.interval_count > 1
    ? `${price.recurring.interval_count} ${price.recurring.interval}s`
    : price.recurring.interval;
  return `${amount} / ${interval}`;
}

function billingMatches(course: Course, price: Stripe.Price) {
  const recurring = Boolean(price.recurring);
  return course.billing === "subscription" ? recurring : !recurring;
}

export async function loadCourseOffers(): Promise<CourseOffer[]> {
  const stripe = getStripe();
  if (!stripe) {
    return courses.map((course) => toOffer(course, false, null));
  }

  return Promise.all(
    courses.map(async (course) => {
      const priceId = priceIdFor(course);
      if (!priceId) return toOffer(course, false, null);
      try {
        const price = await stripe.prices.retrieve(priceId);
        if (!price.active || !billingMatches(course, price)) return toOffer(course, false, null);
        return toOffer(course, true, formatPrice(price));
      } catch {
        return toOffer(course, false, null);
      }
    }),
  );
}

function toOffer(course: Course, purchasable: boolean, priceLabel: string | null): CourseOffer {
  return {
    id: course.id,
    title: course.title,
    kicker: course.kicker,
    summary: course.summary,
    details: course.details,
    image: course.image,
    alt: course.alt,
    objectPosition: course.objectPosition,
    billing: course.billing,
    duration: course.duration,
    featured: course.featured,
    purchasable,
    priceLabel,
  };
}

export async function requestOrigin() {
  const headerList = await headers();
  const host = headerList.get("x-forwarded-host") ?? headerList.get("host");
  if (!host) return "http://localhost:3000";
  const proto = headerList.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  return `${proto}://${host}`;
}

export async function createCourseCheckout(courseId: string): Promise<{ url: string } | { error: string }> {
  const course = courseById(courseId);
  const priceId = course ? priceIdFor(course) : undefined;
  const stripe = getStripe();
  if (!course || !priceId || !stripe) {
    return { error: "Enrollment is not connected to the studio’s Stripe account yet." };
  }

  const origin = await requestOrigin();
  const metadata = { courseId: course.id };

  try {
    const session = await stripe.checkout.sessions.create({
      mode: course.billing,
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: `${origin}/courses/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/courses?canceled=${course.id}`,
      metadata,
      allow_promotion_codes: true,
      integration_identifier: integrationIdentifier(),
      ...(course.billing === "payment"
        ? { customer_creation: "always" as const, payment_intent_data: { metadata } }
        : { subscription_data: { metadata } }),
    });
    if (!session.url) return { error: "Checkout could not be opened. Please try again." };
    return { url: session.url };
  } catch (error) {
    console.error("course.checkout.failed", course.id, error instanceof Error ? error.message : "unknown");
    return { error: "Checkout could not be opened. Please try again." };
  }
}

export async function loadCheckoutConfirmation(sessionId: string): Promise<CheckoutConfirmation | null> {
  const stripe = getStripe();
  if (!stripe || !sessionId.startsWith("cs_")) return null;
  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    const items = await stripe.checkout.sessions.listLineItems(sessionId, { limit: 10 });
    const fromPrice = items.data
      .map((item) => courseByPriceId(item.price?.id))
      .find((course): course is Course => Boolean(course));
    const course = fromPrice ?? courseById(session.metadata?.courseId);
    return {
      title: course?.title ?? items.data[0]?.description ?? "your course",
      paid: session.payment_status !== "unpaid",
    };
  } catch {
    return null;
  }
}

export type AccessAction = "grant" | "revoke" | "payment_failed";

export function recordCourseAccess(change: {
  action: AccessAction;
  courseId: string;
  email: string | null;
  stripeId: string;
  reason: string;
}) {
  console.info(
    JSON.stringify({
      type: "course_access",
      action: change.action,
      courseId: change.courseId,
      stripeId: change.stripeId,
      reason: change.reason,
      hasEmail: Boolean(change.email),
    }),
  );
}

export async function coursesForSession(session: Stripe.Checkout.Session): Promise<Course[]> {
  const stripe = getStripe();
  if (!stripe) return [];
  const items = await stripe.checkout.sessions.listLineItems(session.id, { limit: 20 });
  const matched = items.data
    .map((item) => courseByPriceId(item.price?.id))
    .filter((course): course is Course => Boolean(course));
  if (matched.length > 0) return matched;
  const fallback = courseById(session.metadata?.courseId);
  return fallback ? [fallback] : [];
}

export function sessionEmail(session: Stripe.Checkout.Session) {
  return session.customer_details?.email ?? session.customer_email ?? null;
}
