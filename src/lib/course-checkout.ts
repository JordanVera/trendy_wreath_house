import { randomBytes } from "node:crypto";
import { headers } from "next/headers";
import type Stripe from "stripe";
import { getStripe } from "@/lib/stripe";

const letters = "abcdefghijklmnopqrstuvwxyz";
const FALLBACK_COURSE_IMAGE = "/images/portfolio/img-0986.webp";

export type CourseBilling = "payment" | "subscription";

export type CourseOffer = {
  id: string;
  priceId: string;
  title: string;
  kicker: string;
  summary: string;
  details: readonly string[];
  image: string;
  alt: string;
  billing: CourseBilling;
  duration?: string;
  featured: boolean;
  priceLabel: string;
  sortOrder: number;
};

export type CourseCatalogResult = {
  status: "connected" | "unconfigured" | "error";
  offers: CourseOffer[];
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
  const interval =
    price.recurring.interval_count > 1
      ? `${price.recurring.interval_count} ${price.recurring.interval}s`
      : price.recurring.interval;
  return `${amount} / ${interval}`;
}

function matchesCourseFilter(product: Stripe.Product): boolean {
  const requiredTag = process.env.STRIPE_COURSE_PRODUCT_TAG?.trim().toLowerCase();
  if (!requiredTag) return true;
  const category = product.metadata?.category?.trim().toLowerCase();
  const type = product.metadata?.type?.trim().toLowerCase();
  return category === requiredTag || type === requiredTag;
}

function parseHighlights(raw: string | undefined): string[] {
  if (!raw) return [];
  return raw
    .split(/\||\n/)
    .map((entry) => entry.trim())
    .filter(Boolean);
}

async function resolveActivePrice(
  stripe: Stripe,
  product: Stripe.Product,
): Promise<Stripe.Price | null> {
  if (
    product.default_price &&
    typeof product.default_price !== "string" &&
    product.default_price.active &&
    product.default_price.unit_amount != null
  ) {
    return product.default_price;
  }

  if (typeof product.default_price === "string") {
    try {
      const price = await stripe.prices.retrieve(product.default_price);
      if (price.active && price.unit_amount != null) return price;
    } catch {
      // Fall through to listing active prices
    }
  }

  try {
    const prices = await stripe.prices.list({
      product: product.id,
      active: true,
      limit: 1,
    });
    const first = prices.data[0];
    if (first && first.unit_amount != null) return first;
  } catch {
    return null;
  }

  return null;
}

function toCourseOffer(product: Stripe.Product, price: Stripe.Price): CourseOffer | null {
  const priceLabel = formatPrice(price);
  if (!priceLabel) return null;

  const billing: CourseBilling = price.recurring ? "subscription" : "payment";
  const parsedOrder = Number(product.metadata?.sort_order);
  const sortOrder = Number.isFinite(parsedOrder) ? parsedOrder : 999;

  return {
    id: product.id,
    priceId: price.id,
    title: product.name,
    kicker:
      product.metadata?.kicker?.trim() ||
      (billing === "subscription" ? "Membership" : "Video Lesson"),
    summary: product.description?.trim() || "",
    details: parseHighlights(product.metadata?.highlights),
    image: product.images?.[0] || FALLBACK_COURSE_IMAGE,
    alt: product.name,
    billing,
    duration: product.metadata?.duration?.trim() || undefined,
    featured: product.metadata?.featured?.trim().toLowerCase() === "true",
    priceLabel,
    sortOrder,
  };
}

export async function loadCourseOffers(): Promise<CourseCatalogResult> {
  const stripe = getStripe();
  if (!stripe) {
    return { status: "unconfigured", offers: [] };
  }

  try {
    const list = await stripe.products.list({
      active: true,
      limit: 100,
      expand: ["data.default_price"],
    });

    const eligible = list.data.filter(matchesCourseFilter);

    const resolved = await Promise.all(
      eligible.map(async (product) => {
        const price = await resolveActivePrice(stripe, product);
        if (!price) return null;
        return toCourseOffer(product, price);
      }),
    );

    const offers = resolved
      .filter((offer): offer is CourseOffer => Boolean(offer))
      .sort((a, b) => {
        if (a.featured !== b.featured) return a.featured ? -1 : 1;
        if (a.sortOrder !== b.sortOrder) return a.sortOrder - b.sortOrder;
        return a.title.localeCompare(b.title);
      });

    return { status: "connected", offers };
  } catch (error) {
    console.error("courses.stripe.load_failed", error instanceof Error ? error.message : "unknown");
    return { status: "error", offers: [] };
  }
}

export async function requestOrigin() {
  const headerList = await headers();
  const host = headerList.get("x-forwarded-host") ?? headerList.get("host");
  if (!host) return "http://localhost:3000";
  const proto =
    headerList.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  return `${proto}://${host}`;
}

export async function createCourseCheckout(
  productId: string,
): Promise<{ url: string } | { error: string }> {
  const stripe = getStripe();
  if (!stripe) {
    return { error: "Enrollment is not connected to the studio’s Stripe account yet." };
  }

  if (!productId.startsWith("prod_")) {
    return { error: "Invalid course selection." };
  }

  try {
    const product = await stripe.products.retrieve(productId, {
      expand: ["default_price"],
    });

    if (!product.active || !matchesCourseFilter(product)) {
      return { error: "This course is currently unavailable." };
    }

    const price = await resolveActivePrice(stripe, product);
    if (!price) {
      return { error: "Pricing for this course is not active in Stripe yet." };
    }

    const billing: CourseBilling = price.recurring ? "subscription" : "payment";
    const origin = await requestOrigin();
    const metadata = {
      productId: product.id,
      productName: product.name,
      priceId: price.id,
    };

    const session = await stripe.checkout.sessions.create({
      mode: billing,
      line_items: [{ price: price.id, quantity: 1 }],
      success_url: `${origin}/courses/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/courses?canceled=${encodeURIComponent(product.id)}`,
      metadata,
      allow_promotion_codes: true,
      integration_identifier: integrationIdentifier(),
      ...(billing === "payment"
        ? { customer_creation: "always" as const, payment_intent_data: { metadata } }
        : { subscription_data: { metadata } }),
    });

    if (!session.url) return { error: "Checkout could not be opened. Please try again." };
    return { url: session.url };
  } catch (error) {
    console.error(
      "course.checkout.failed",
      productId,
      error instanceof Error ? error.message : "unknown",
    );
    return { error: "Checkout could not be opened. Please try again." };
  }
}

export async function loadCheckoutConfirmation(
  sessionId: string,
): Promise<CheckoutConfirmation | null> {
  const stripe = getStripe();
  if (!stripe || !sessionId.startsWith("cs_")) return null;
  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    const items = await stripe.checkout.sessions.listLineItems(sessionId, { limit: 10 });
    const title =
      session.metadata?.productName ||
      items.data[0]?.description ||
      "your course";
    return {
      title,
      paid: session.payment_status !== "unpaid",
    };
  } catch {
    return null;
  }
}

export type AccessAction = "grant" | "revoke" | "payment_failed";

export function recordCourseAccess(change: {
  action: AccessAction;
  productId: string;
  productName?: string | null;
  email: string | null;
  stripeId: string;
  reason: string;
}) {
  console.info(
    JSON.stringify({
      type: "course_access",
      action: change.action,
      productId: change.productId,
      productName: change.productName ?? null,
      stripeId: change.stripeId,
      reason: change.reason,
      hasEmail: Boolean(change.email),
    }),
  );
}

export async function productsForSession(
  session: Stripe.Checkout.Session,
): Promise<Array<{ productId: string; productName: string | null }>> {
  const stripe = getStripe();
  if (!stripe) return [];

  const items = await stripe.checkout.sessions.listLineItems(session.id, {
    limit: 20,
    expand: ["data.price.product"],
  });

  const resolved = items.data
    .map((item) => {
      const product = item.price?.product;
      if (product && typeof product !== "string" && !("deleted" in product && product.deleted)) {
        return { productId: product.id, productName: product.name };
      }
      if (typeof product === "string") {
        return { productId: product, productName: item.description ?? null };
      }
      return null;
    })
    .filter((entry): entry is { productId: string; productName: string | null } => Boolean(entry));

  if (resolved.length > 0) return resolved;

  if (session.metadata?.productId) {
    return [
      {
        productId: session.metadata.productId,
        productName: session.metadata.productName ?? null,
      },
    ];
  }

  return [];
}

export function sessionEmail(session: Stripe.Checkout.Session) {
  return session.customer_details?.email ?? session.customer_email ?? null;
}
