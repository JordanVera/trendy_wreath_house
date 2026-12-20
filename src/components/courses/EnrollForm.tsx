"use client";

import { useActionState } from "react";
import { startCourseCheckout, type CheckoutState } from "@/app/courses/actions";

const initialState: CheckoutState = null;

export function EnrollForm({
  courseId,
  purchasable,
  label,
  tone = "dark",
}: {
  courseId: string;
  purchasable: boolean;
  label: string;
  tone?: "dark" | "light";
}) {
  const [state, action, pending] = useActionState(startCourseCheckout, initialState);
  const buttonClass =
    tone === "light"
      ? "inline-flex min-h-11 items-center border border-ink/80 px-7 text-[0.72rem] tracking-[0.22em] text-ink uppercase transition-colors duration-300 hover:bg-ink hover:text-ivory disabled:cursor-not-allowed disabled:opacity-50"
      : "inline-flex min-h-11 items-center border border-gold/80 px-7 text-[0.72rem] tracking-[0.22em] text-ivory uppercase transition-colors duration-300 hover:bg-gold hover:text-ink disabled:cursor-not-allowed disabled:opacity-50";

  if (!purchasable) {
    return (
      <p className={tone === "light" ? "text-sm text-ink/60" : "text-sm text-muted"}>Enrollment opens soon.</p>
    );
  }

  return (
    <form action={action} className="flex flex-col items-start gap-3">
      <input type="hidden" name="courseId" value={courseId} />
      <button type="submit" className={buttonClass} disabled={pending}>
        {pending ? "Opening checkout" : label}
      </button>
      {state?.error ? (
        <p role="alert" className={tone === "light" ? "max-w-xs text-sm text-ink/80" : "max-w-xs text-sm text-champagne"}>
          {state.error}
        </p>
      ) : null}
    </form>
  );
}
