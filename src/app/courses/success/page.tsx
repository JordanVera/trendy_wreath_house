import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { loadCheckoutConfirmation } from "@/lib/course-checkout";

export const metadata: Metadata = {
  title: "Enrollment confirmed",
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
      <main className="bg-ink px-6 pt-36 pb-24 text-ivory lg:px-12">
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
  return <Confirmation title={confirmation?.title ?? null} paid={confirmation?.paid ?? false} pending={false} />;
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
  const heading = pending ? "Confirming enrollment" : paid ? "Your place is confirmed." : "Payment is still clearing.";
  const body = pending
    ? "Stripe is confirming this checkout."
    : paid && title
      ? `${title} is paid. A receipt is on its way from Stripe, and the studio sends access to the email you entered.`
      : "If you finished checkout, the receipt from Stripe is the record. Access follows once the payment clears. You do not need to pay again.";

  return (
    <div className="mx-auto max-w-3xl">
      <p className="eyebrow">Enrollment</p>
      <h1 className="mt-6 font-serif text-[clamp(3.2rem,6vw,5.6rem)] leading-[0.92] tracking-[-0.03em]">{heading}</h1>
      <p className="mt-8 max-w-md text-base leading-relaxed text-muted md:text-lg">{body}</p>
      <Link href="/courses" className="nav-link mt-10 inline-flex min-h-11 items-center">
        Back to courses
      </Link>
    </div>
  );
}
