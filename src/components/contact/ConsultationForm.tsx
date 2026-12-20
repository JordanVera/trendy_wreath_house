"use client";

import { useSearchParams } from "next/navigation";
import { type FormEvent, useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { contact } from "@/data/site-content";
import { cn } from "@/lib/utils";

const PROJECT_OPTIONS = [
  { id: "residential", label: "Residential Installation" },
  { id: "commercial", label: "Commercial & Hospitality" },
  { id: "seasonal", label: "Year-Round Seasonal" },
  { id: "custom", label: "Custom Design" },
  { id: "general", label: "General Inquiry" },
] as const;

const SEASON_OPTIONS = [
  "Holiday & Winter",
  "Spring Refresh",
  "Summer Styling",
  "Autumn / Halloween",
  "Year-Round Retainer",
  "Flexible / Upcoming Event",
] as const;

type FormState = {
  projectType: string;
  season: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  message: string;
  website: string;
};

const VALID_SERVICES = new Set<string>(PROJECT_OPTIONS.map((option) => option.id));

export function ConsultationForm() {
  const searchParams = useSearchParams();
  const serviceParam = searchParams.get("service") ?? "";
  const defaultProjectType = VALID_SERVICES.has(serviceParam) ? serviceParam : "residential";

  const [projectOverride, setProjectOverride] = useState<{
    sourceParam: string;
    value: string;
  } | null>(null);
  const selectedProjectType =
    projectOverride && projectOverride.sourceParam === serviceParam
      ? projectOverride.value
      : defaultProjectType;

  const [values, setValues] = useState<Omit<FormState, "projectType">>({
    season: "Holiday & Winter",
    name: "",
    email: "",
    phone: "",
    location: "",
    message: "",
    website: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");
  const [submitted, setSubmitted] = useState<{ delivered: boolean; projectLabel: string } | null>(
    null,
  );

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setServerError("");

    const nextErrors: Record<string, string> = {};
    if (values.name.trim().length < 2) nextErrors.name = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (values.message.trim().length < 10) {
      nextErrors.message = "Please share a few details about your space, rooms, or desired look.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, projectType: selectedProjectType }),
      });
      const data = (await response.json()) as {
        ok?: boolean;
        delivered?: boolean;
        error?: string;
        fieldErrors?: Record<string, string>;
      };

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) setErrors(data.fieldErrors);
        setServerError(data.error ?? "Something went wrong. Please try again.");
        return;
      }

      const projectLabel =
        PROJECT_OPTIONS.find((item) => item.id === selectedProjectType)?.label ?? "Consultation";
      setSubmitted({ delivered: Boolean(data.delivered), projectLabel });
    } catch {
      setServerError("Unable to reach the studio right now. Please call or email us directly.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div
        role="status"
        className="border border-gold/35 bg-charcoal p-8 md:p-12"
      >
        <CheckCircle2 className="h-9 w-9 text-gold" />
        <p className="mt-5 eyebrow">Inquiry Received</p>
        <h2 className="mt-3 font-serif text-4xl leading-tight text-ivory">
          Thank you for reaching out.
        </h2>
        <p className="mt-5 max-w-lg text-base leading-relaxed text-ivory/80">
          We have received your <span className="text-champagne">{submitted.projectLabel}</span>{" "}
          inquiry and look forward to learning more about your space. Our studio will respond
          within 1–2 business days.
        </p>
        {!submitted.delivered ? (
          <p className="mt-4 max-w-lg border-l-2 border-gold/60 pl-4 text-xs leading-relaxed text-muted">
            Preview mode: email delivery is ready to activate once Resend credentials are added.
            For immediate assistance, reach us at{" "}
            <a href={`mailto:${contact.email}`} className="text-champagne underline">
              {contact.email}
            </a>{" "}
            or {contact.phones[0]}.
          </p>
        ) : null}
        <button
          type="button"
          onClick={() => {
            setSubmitted(null);
            setValues((current) => ({ ...current, name: "", email: "", phone: "", location: "", message: "" }));
          }}
          className="btn-outline mt-8"
        >
          Send Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="flex flex-col gap-8 border border-gold/20 bg-charcoal p-7 md:p-10"
    >
      {/* Honeypot */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="inquiry-website">Website</label>
        <input
          id="inquiry-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(event) => setValues((current) => ({ ...current, website: event.target.value }))}
        />
      </div>

      {/* Project Type */}
      <div>
        <p className="text-[0.68rem] tracking-[0.22em] text-gold uppercase">Project Type</p>
        <div className="mt-3 flex flex-wrap gap-2.5">
          {PROJECT_OPTIONS.map((option) => {
            const selected = selectedProjectType === option.id;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setProjectOverride({ sourceParam: serviceParam, value: option.id })}
                className={cn(
                  "min-h-10 border px-4 text-xs tracking-[0.16em] uppercase transition-colors",
                  selected
                    ? "border-gold bg-gold font-medium text-ink"
                    : "border-gold/25 bg-ink/50 text-ivory/80 hover:border-gold/60 hover:text-champagne",
                )}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Season / Timeline */}
      <div>
        <label htmlFor="inquiry-season" className="text-[0.68rem] tracking-[0.22em] text-gold uppercase">
          Target Season or Timeline
        </label>
        <select
          id="inquiry-season"
          name="season"
          value={values.season}
          onChange={(event) => setValues((current) => ({ ...current, season: event.target.value }))}
          className="mt-3 w-full border border-gold/30 bg-ink px-4 py-3.5 text-sm text-ivory outline-none transition-colors focus:border-gold"
        >
          {SEASON_OPTIONS.map((option) => (
            <option key={option} value={option} className="bg-ink text-ivory">
              {option}
            </option>
          ))}
        </select>
      </div>

      {/* Name & Email */}
      <div className="grid gap-6 sm:grid-cols-2">
        <InputField
          id="inquiry-name"
          label="Full Name *"
          value={values.name}
          error={errors.name}
          autoComplete="name"
          placeholder="Your name"
          onChange={(value) => setValues((current) => ({ ...current, name: value }))}
        />
        <InputField
          id="inquiry-email"
          label="Email Address *"
          type="email"
          value={values.email}
          error={errors.email}
          autoComplete="email"
          placeholder="you@example.com"
          onChange={(value) => setValues((current) => ({ ...current, email: value }))}
        />
      </div>

      {/* Phone & Location */}
      <div className="grid gap-6 sm:grid-cols-2">
        <InputField
          id="inquiry-phone"
          label="Phone Number"
          type="tel"
          value={values.phone}
          autoComplete="tel"
          placeholder="(346) 555-0199"
          onChange={(value) => setValues((current) => ({ ...current, phone: value }))}
        />
        <InputField
          id="inquiry-location"
          label="City / Neighborhood"
          value={values.location}
          placeholder="e.g., The Woodlands, River Oaks, Spring"
          onChange={(value) => setValues((current) => ({ ...current, location: value }))}
        />
      </div>

      {/* Details */}
      <div>
        <label htmlFor="inquiry-message" className="text-[0.68rem] tracking-[0.22em] text-gold uppercase">
          Tell Us About Your Space *
        </label>
        <textarea
          id="inquiry-message"
          name="message"
          rows={5}
          value={values.message}
          onChange={(event) => setValues((current) => ({ ...current, message: event.target.value }))}
          placeholder="Share which rooms, entrances, or commercial spaces you would like styled, your preferred color palette, and any target dates..."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "inquiry-message-error" : undefined}
          className="mt-3 w-full resize-y border border-gold/30 bg-ink px-4 py-3.5 text-sm leading-relaxed text-ivory placeholder:text-muted/60 outline-none transition-colors focus:border-gold"
        />
        {errors.message ? (
          <p id="inquiry-message-error" className="mt-2 text-xs text-champagne">
            {errors.message}
          </p>
        ) : null}
      </div>

      {serverError ? (
        <p role="alert" className="border border-champagne/40 bg-espresso px-4 py-3 text-sm text-champagne">
          {serverError}
        </p>
      ) : null}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={submitting}
          className="btn-gold disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? "Sending Inquiry..." : "Request Consultation"}
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
        <p className="text-xs text-muted">Response typically within 1–2 business days.</p>
      </div>
    </form>
  );
}

function InputField({
  id,
  label,
  value,
  error,
  onChange,
  type = "text",
  autoComplete,
  placeholder,
}: {
  id: string;
  label: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
  type?: string;
  autoComplete?: string;
  placeholder?: string;
}) {
  const errorId = `${id}-error`;
  return (
    <div>
      <label htmlFor={id} className="text-[0.68rem] tracking-[0.22em] text-gold uppercase">
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        autoComplete={autoComplete}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className="mt-3 w-full border border-gold/30 bg-ink px-4 py-3.5 text-sm text-ivory placeholder:text-muted/60 outline-none transition-colors focus:border-gold"
      />
      {error ? (
        <p id={errorId} className="mt-2 text-xs text-champagne">
          {error}
        </p>
      ) : null}
    </div>
  );
}
