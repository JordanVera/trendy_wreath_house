"use server";

import { redirect, unstable_rethrow } from "next/navigation";
import { createCourseCheckout } from "@/lib/course-checkout";

export type CheckoutState = { error: string } | null;

export async function startCourseCheckout(
  _state: CheckoutState,
  formData: FormData,
): Promise<CheckoutState> {
  const productId = formData.get("productId");
  if (typeof productId !== "string" || !productId.trim()) {
    return { error: "Choose a course to enroll." };
  }

  try {
    const result = await createCourseCheckout(productId.trim());
    if ("error" in result) return result;
    redirect(result.url);
  } catch (error) {
    unstable_rethrow(error);
    return { error: "Checkout could not be opened. Please try again." };
  }
}
