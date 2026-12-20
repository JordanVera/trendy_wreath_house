import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { CheckCircle2 } from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { loadCheckoutConfirmation } from "@/lib/course-checkout";

export const metadata: Metadata = {
  title: "Enrollment Confirmed",
  robots: { index: false, follow: false },
};

export default function CourseSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string | string[] }>;
}) {
  return (
    <>
      <Navbar />
      <main className="min-h-[75svh] bg-ink px-6 pt-40 pb-24 text-ivory lg:px-12">
        <Suspense fallback={<Confirmation title={null} paid={false} pending />}>
          <Confirmed searchParams={searchParams} />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}

async function Confirmed({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string | string[] }>;
}) {
  const params = await searchParams;
  const sessionId = params.session_id;
  const id = Array.isArray(sessionId) ? sessionId[0] : sessionId;
  const confirmation = id ? await loadCheckoutConfirmation(id) : null;
  return (
    <Confirmation
      title={confirmation?.title ?? null}
      paid={confirmation?.paid ?? false}
      pending={false}
    />
  );
}

function Confirmation({
  title,
  paid,
  pending,
}: {
  title: string | null;
  paid: boolean;
  pending: boolean;
}) {
  const heading = pending
    ? "Confirming enrollment..."
    : paid
      ? "Your place is confirmed."
      : "Payment is still clearing.";
  const body = pending
    ? "Stripe is confirming your checkout session."
    : paid && title
      ? `${title} is paid. A receipt is on its way from Stripe, and studio access will be sent to the email address you entered at checkout.`
      : "If you completed checkout, your Stripe receipt is your confirmation. Access follows automatically once payment clears — you do not need to pay again.";

  return (
    <div className="mx-auto max-w-3xl border border-gold/25 bg-charcoal p-8 md:p-14">
      {paid ? <CheckCircle2 className="h-9 w-9 text-gold" /> : null}
      <p className="mt-5 eyebrow">Online Courses · Enrollment</p>
      <h1 className="display-page mt-4 text-ivory">{heading}</h1>
      <p className="mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg">{body}</p>
      <div className="mt-10 flex flex-wrap gap-4">
        <Link href="/courses" className="btn-gold">
          Back to Courses
        </Link>
        <Link href="/" className="btn-outline">
          Return Home
        </Link>
      </div>
    </div>
  );
}
