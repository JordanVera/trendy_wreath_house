import type Stripe from "stripe";
import { courseById, courseByPriceId, type Course } from "@/data/courses";
import { coursesForSession, recordCourseAccess, sessionEmail, type AccessAction } from "@/lib/course-checkout";
import { getStripe } from "@/lib/stripe";

export async function handleStripeEvent(event: Stripe.Event) {
  switch (event.type) {
    case "checkout.session.completed":
    case "checkout.session.async_payment_succeeded": {
      const session = event.data.object;
      if (session.payment_status === "unpaid") return;
      await applySession(session, "grant", event.type);
      return;
    }
    case "checkout.session.async_payment_failed": {
      await applySession(event.data.object, "payment_failed", event.type);
      return;
    }
    case "invoice.paid": {
      await applyInvoice(event.data.object, "grant", event.type);
      return;
    }
    case "invoice.payment_failed": {
      await applyInvoice(event.data.object, "payment_failed", event.type);
      return;
    }
    case "customer.subscription.deleted": {
      await applySubscription(event.data.object, "revoke", "subscription_deleted");
      return;
    }
    case "customer.subscription.updated": {
      const subscription = event.data.object;
      if (
        subscription.status === "canceled" ||
        subscription.status === "unpaid" ||
        subscription.status === "incomplete_expired"
      ) {
        await applySubscription(subscription, "revoke", subscription.status);
      }
      return;
    }
    case "charge.refunded": {
      const charge = event.data.object;
      if (charge.amount_refunded < charge.amount) return;
      await applyCharge(charge, "revoke", "refunded");
      return;
    }
    case "charge.dispute.created": {
      await applyCharge(await resolveCharge(event.data.object.charge), "revoke", "dispute");
      return;
    }
    case "radar.early_fraud_warning.created": {
      await applyCharge(await resolveCharge(event.data.object.charge), "revoke", "early_fraud_warning");
      return;
    }
    default:
      return;
  }
}

async function applySession(session: Stripe.Checkout.Session, action: AccessAction, reason: string) {
  const matched = await coursesForSession(session);
  const email = sessionEmail(session);
  for (const course of matched) {
    recordCourseAccess({ action, courseId: course.id, email, stripeId: session.id, reason });
  }
}

async function applyInvoice(invoice: Stripe.Invoice, action: AccessAction, reason: string) {
  const email = invoice.customer_email;
  const matched = coursesFromInvoice(invoice);
  for (const course of matched) {
    recordCourseAccess({ action, courseId: course.id, email, stripeId: invoice.id, reason });
  }
}

function coursesFromInvoice(invoice: Stripe.Invoice): Course[] {
  const matched = invoice.lines.data
    .map((line) => {
      const price = line.pricing?.price_details?.price;
      const priceId = typeof price === "string" ? price : price?.id;
      return courseByPriceId(priceId);
    })
    .filter((course): course is Course => Boolean(course));
  return uniqueCourses(matched);
}

async function applySubscription(subscription: Stripe.Subscription, action: AccessAction, reason: string) {
  const email = await customerEmail(subscription.customer);
  const matched = subscription.items.data
    .map((item) => courseByPriceId(item.price.id))
    .filter((course): course is Course => Boolean(course));
  const fallback = courseById(subscription.metadata?.courseId);
  const courses = matched.length > 0 ? uniqueCourses(matched) : fallback ? [fallback] : [];
  for (const course of courses) {
    recordCourseAccess({ action, courseId: course.id, email, stripeId: subscription.id, reason });
  }
}

async function applyCharge(charge: Stripe.Charge | null, action: AccessAction, reason: string) {
  if (!charge) return;
  const stripe = getStripe();
  if (!stripe) return;
  const email = charge.billing_details.email ?? charge.receipt_email;
  const paymentIntentId = typeof charge.payment_intent === "string" ? charge.payment_intent : charge.payment_intent?.id;
  if (!paymentIntentId) return;

  const sessions = await stripe.checkout.sessions.list({ payment_intent: paymentIntentId, limit: 1 });
  const session = sessions.data[0];
  if (session) {
    await applySession(session, action, reason);
    return;
  }

  const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);
  const course = courseById(paymentIntent.metadata?.courseId);
  if (!course) return;
  recordCourseAccess({ action, courseId: course.id, email, stripeId: charge.id, reason });
}

async function resolveCharge(charge: string | Stripe.Charge | null): Promise<Stripe.Charge | null> {
  if (!charge) return null;
  if (typeof charge !== "string") return charge;
  const stripe = getStripe();
  if (!stripe) return null;
  return stripe.charges.retrieve(charge);
}

async function customerEmail(customer: string | Stripe.Customer | Stripe.DeletedCustomer) {
  if (typeof customer !== "string") {
    return customer.deleted ? null : customer.email;
  }
  const stripe = getStripe();
  if (!stripe) return null;
  const record = await stripe.customers.retrieve(customer);
  return record.deleted ? null : record.email;
}

function uniqueCourses(list: Course[]) {
  return [...new Map(list.map((course) => [course.id, course])).values()];
}
