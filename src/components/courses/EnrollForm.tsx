"use client";

import { useActionState } from "react";
import { ArrowRight } from "lucide-react";
import { startCourseCheckout, type CheckoutState } from "@/app/courses/actions";

const initialState: CheckoutState = null;

export function EnrollForm({
  productId,
  label,
  tone = "dark",
}: {
  productId: string;
  label: string;
  tone?: "dark" | "light";
}) {
  const [state, action, pending] = useActionState(startCourseCheckout, initialState);
  const buttonClass = tone === "light" ? "btn-outline-dark" : "btn-gold";

  return (
    <form action={action} className="flex flex-col items-start gap-3">
      <input type="hidden" name="productId" value={productId} />
      <button
        type="submit"
        className={`${buttonClass} disabled:cursor-not-allowed disabled:opacity-50`}
        disabled={pending}
      >
        {pending ? "Opening Stripe Checkout..." : label}
        {pending ? null : <ArrowRight className="h-3.5 w-3.5" />}
      </button>
      {state?.error ? (
        <p
          role="alert"
          className={
            tone === "light" ? "max-w-xs text-xs text-ink/80" : "max-w-xs text-xs text-champagne"
          }
        >
          {state.error}
        </p>
      ) : null}
    </form>
  );
}
