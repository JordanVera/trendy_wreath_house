import type Stripe from "stripe";
import {
  productsForSession,
  recordCourseAccess,
  sessionEmail,
  type AccessAction,
} from "@/lib/course-checkout";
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
      await applyCharge(
        await resolveCharge(event.data.object.charge),
        "revoke",
        "early_fraud_warning",
      );
      return;
    }
    default:
      return;
  }
}

async function applySession(
  session: Stripe.Checkout.Session,
  action: AccessAction,
  reason: string,
) {
  const matched = await productsForSession(session);
  const email = sessionEmail(session);
  for (const item of matched) {
    recordCourseAccess({
      action,
      productId: item.productId,
      productName: item.productName,
      email,
      stripeId: session.id,
      reason,
    });
  }
}

async function applyInvoice(invoice: Stripe.Invoice, action: AccessAction, reason: string) {
  const email = invoice.customer_email;
  const seen = new Set<string>();
  for (const line of invoice.lines.data) {
    const product = line.pricing?.price_details?.product;
    const productId = typeof product === "string" ? product : undefined;
    if (!productId || seen.has(productId)) continue;
    seen.add(productId);
    recordCourseAccess({
      action,
      productId,
      productName: line.description ?? null,
      email,
      stripeId: invoice.id,
      reason,
    });
  }
}

async function applySubscription(
  subscription: Stripe.Subscription,
  action: AccessAction,
  reason: string,
) {
  const email = await customerEmail(subscription.customer);
  const seen = new Set<string>();
  for (const item of subscription.items.data) {
    const product = item.price.product;
    const productId = typeof product === "string" ? product : product.id;
    if (!productId || seen.has(productId)) continue;
    seen.add(productId);
    recordCourseAccess({
      action,
      productId,
      productName: subscription.metadata?.productName ?? null,
      email,
      stripeId: subscription.id,
      reason,
    });
  }

  if (seen.size === 0 && subscription.metadata?.productId) {
    recordCourseAccess({
      action,
      productId: subscription.metadata.productId,
      productName: subscription.metadata.productName ?? null,
      email,
      stripeId: subscription.id,
      reason,
    });
  }
}

async function applyCharge(charge: Stripe.Charge | null, action: AccessAction, reason: string) {
  if (!charge) return;
  const stripe = getStripe();
  if (!stripe) return;
  const email = charge.billing_details.email ?? charge.receipt_email;
  const paymentIntentId =
    typeof charge.payment_intent === "string" ? charge.payment_intent : charge.payment_intent?.id;
  if (!paymentIntentId) return;

  const sessions = await stripe.checkout.sessions.list({
    payment_intent: paymentIntentId,
    limit: 1,
  });
  const session = sessions.data[0];
  if (session) {
    await applySession(session, action, reason);
    return;
  }

  const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);
  const productId = paymentIntent.metadata?.productId;
  if (!productId) return;
  recordCourseAccess({
    action,
    productId,
    productName: paymentIntent.metadata?.productName ?? null,
    email,
    stripeId: charge.id,
    reason,
  });
}

async function resolveCharge(charge: string | Stripe.Charge | null): Promise<Stripe.Charge | null> {
  if (!charge) return null;
  if (typeof charge !== "string") return charge;
  const stripe = getStripe();
  if (!stripe) return null;
  return stripe.charges.retrieve(charge);
}

async function customerEmail(
  customer: string | Stripe.Customer | Stripe.DeletedCustomer,
) {
  if (typeof customer !== "string") {
    return customer.deleted ? null : customer.email;
  }
  const stripe = getStripe();
  if (!stripe) return null;
  const record = await stripe.customers.retrieve(customer);
  return record.deleted ? null : record.email;
}
