import { handleStripeEvent } from "@/lib/stripe-webhook";
import { getStripe } from "@/lib/stripe";

export async function POST(request: Request) {
  const stripe = getStripe();
  const secret = process.env.STRIPE_WEBHOOK_SECRET?.trim();
  const signature = request.headers.get("stripe-signature");
  if (!stripe || !secret || !signature) {
    return new Response("Webhook is not configured.", { status: 500 });
  }

  const payload = await request.text();
  let event;
  try {
    event = stripe.webhooks.constructEvent(payload, signature, secret);
  } catch {
    return new Response("Invalid signature.", { status: 400 });
  }

  try {
    await handleStripeEvent(event);
  } catch (error) {
    console.error("course.webhook.failed", event.type, error instanceof Error ? error.message : "unknown");
    return new Response("Webhook handler failed.", { status: 500 });
  }

  return new Response("ok", { status: 200 });
}
