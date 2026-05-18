"use client";

import { useEffect, useRef, useState } from "react";

type FormValues = {
  fullName: string;
  email: string;
  phone: string;
  moveInWindow: string;
  weeklyBudget: string;
  about: string;
};

type FieldErrors = Partial<Record<keyof FormValues, string>>;

type Status =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "success" }
  | { kind: "error"; message: string; fieldErrors: FieldErrors };

const INITIAL_VALUES: FormValues = {
  fullName: "",
  email: "",
  phone: "",
  moveInWindow: "",
  weeklyBudget: "",
  about: "",
};

const MOVE_IN_OPTIONS = [
  "ASAP",
  "Next 1-2 months",
  "3+ months",
  "Flexible",
] as const;

const BUDGET_OPTIONS = ["$350-$400", "$400-$450", "$450+"] as const;

const FIELD_LABELS: Record<keyof FormValues, string> = {
  fullName: "Full name",
  email: "Email",
  phone: "Phone",
  moveInWindow: "Preferred move-in",
  weeklyBudget: "Weekly budget",
  about: "Tell us a little about you",
};

const inputClasses =
  "w-full bg-transparent border-b border-ink/30 focus:border-forest outline-none py-3 font-serif text-lg text-ink placeholder:text-ink/40";

const inputErrorClasses = "border-ink/70";

const labelClasses =
  "block font-sans text-xs tracking-[0.2em] uppercase text-ink/70 mb-2";

const fieldErrorClasses =
  "mt-2 font-sans text-xs text-ink/80";

type ServerIssues = {
  fieldErrors?: Record<string, string[] | undefined>;
  formErrors?: string[];
};

function readFieldErrors(issues: unknown): FieldErrors {
  if (!issues || typeof issues !== "object") return {};
  const fieldErrors = (issues as ServerIssues).fieldErrors;
  if (!fieldErrors || typeof fieldErrors !== "object") return {};
  const out: FieldErrors = {};
  (Object.keys(INITIAL_VALUES) as (keyof FormValues)[]).forEach((key) => {
    const messages = fieldErrors[key];
    if (Array.isArray(messages) && messages.length > 0) {
      out[key] = messages[0];
    }
  });
  return out;
}

function bannerForFieldErrors(fieldErrors: FieldErrors): string {
  const keys = Object.keys(fieldErrors) as (keyof FormValues)[];
  if (keys.length === 0) {
    return "Something went wrong. Please try again.";
  }
  if (keys.length === 1) {
    return `Please check the ${FIELD_LABELS[keys[0]]} field.`;
  }
  const labels = keys.map((k) => FIELD_LABELS[k]);
  return `Please check these fields: ${labels.join(", ")}.`;
}

export default function RegisterInterest() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const successHeadingRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    if (status.kind === "success") {
      successHeadingRef.current?.focus();
    }
  }, [status.kind]);

  const update = <K extends keyof FormValues>(key: K, value: FormValues[K]) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    setStatus((prev) => {
      if (prev.kind !== "error") return prev;
      if (!prev.fieldErrors[key]) return prev;
      const next = { ...prev.fieldErrors };
      delete next[key];
      if (Object.keys(next).length === 0) {
        return { kind: "idle" };
      }
      return {
        kind: "error",
        message: bannerForFieldErrors(next),
        fieldErrors: next,
      };
    });
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus({ kind: "submitting" });
    try {
      const res = await fetch("/api/interest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (res.ok) {
        const data = (await res.json().catch(() => null)) as
          | { ok?: boolean }
          | null;
        if (data && data.ok === true) {
          setStatus({ kind: "success" });
          return;
        }
        setStatus({
          kind: "error",
          message: "Something went wrong. Please try again.",
          fieldErrors: {},
        });
        return;
      }
      const data = (await res.json().catch(() => null)) as
        | { error?: string; issues?: unknown }
        | null;
      const fieldErrors = readFieldErrors(data?.issues);
      const message =
        Object.keys(fieldErrors).length > 0
          ? bannerForFieldErrors(fieldErrors)
          : data?.error || "Something went wrong. Please try again.";
      setStatus({ kind: "error", message, fieldErrors });
    } catch {
      setStatus({
        kind: "error",
        message: "Network error. Please try again.",
        fieldErrors: {},
      });
    }
  };

  const submitting = status.kind === "submitting";
  const fieldErrors: FieldErrors =
    status.kind === "error" ? status.fieldErrors : {};

  const renderFieldError = (key: keyof FormValues) => {
    const message = fieldErrors[key];
    if (!message) return null;
    return (
      <p id={`${key}-error`} className={fieldErrorClasses}>
        {message}
      </p>
    );
  };

  const inputClassesFor = (key: keyof FormValues) =>
    fieldErrors[key] ? `${inputClasses} ${inputErrorClasses}` : inputClasses;

  const ariaPropsFor = (key: keyof FormValues) =>
    fieldErrors[key]
      ? { "aria-invalid": true as const, "aria-describedby": `${key}-error` }
      : {};

  return (
    <section id="register" className="bg-bone py-24 lg:py-32">
      <div className="mx-auto max-w-3xl px-6 lg:px-10">
        <p className="font-sans text-xs uppercase tracking-[0.2em] text-forest">
          Register interest
        </p>
        <h2 className="mt-6 font-serif text-4xl md:text-5xl text-ink leading-tight">
          Tell us who you are.
        </h2>
        <p className="mt-6 font-sans text-base text-ink/75 max-w-2xl">
          We will be in touch within a few days with the homes that fit. No
          spam, no agent calls.
        </p>

        {status.kind === "success" ? (
          <div
            role="status"
            aria-live="polite"
            className="mt-12 border-t border-ink/15 pt-12"
          >
            <h3
              ref={successHeadingRef}
              tabIndex={-1}
              className="font-serif text-3xl md:text-4xl text-ink leading-tight focus:outline-none"
            >
              Thanks. We will be in touch within a few days.
            </h3>
            <p className="mt-4 font-sans text-base text-ink/70 max-w-xl">
              We have your email. If a home fits, we will introduce you to the
              residents over coffee or a video call before anyone signs
              anything.
            </p>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate className="mt-12 space-y-10">
            <div>
              <label htmlFor="fullName" className={labelClasses}>
                Full name
              </label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                required
                aria-required="true"
                autoComplete="name"
                value={values.fullName}
                onChange={(e) => update("fullName", e.target.value)}
                className={inputClassesFor("fullName")}
                {...ariaPropsFor("fullName")}
              />
              {renderFieldError("fullName")}
            </div>

            <div>
              <label htmlFor="email" className={labelClasses}>
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                aria-required="true"
                autoComplete="email"
                value={values.email}
                onChange={(e) => update("email", e.target.value)}
                className={inputClassesFor("email")}
                {...ariaPropsFor("email")}
              />
              {renderFieldError("email")}
            </div>

            <div>
              <label htmlFor="phone" className={labelClasses}>
                Phone (optional)
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                value={values.phone}
                onChange={(e) => update("phone", e.target.value)}
                className={inputClassesFor("phone")}
                {...ariaPropsFor("phone")}
              />
              {renderFieldError("phone")}
            </div>

            <div>
              <label htmlFor="moveInWindow" className={labelClasses}>
                Preferred move-in
              </label>
              <select
                id="moveInWindow"
                name="moveInWindow"
                required
                aria-required="true"
                value={values.moveInWindow}
                onChange={(e) => update("moveInWindow", e.target.value)}
                className={inputClassesFor("moveInWindow")}
                {...ariaPropsFor("moveInWindow")}
              >
                <option value="" disabled>
                  Select a window
                </option>
                {MOVE_IN_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              {renderFieldError("moveInWindow")}
            </div>

            <div>
              <label htmlFor="weeklyBudget" className={labelClasses}>
                Weekly budget
              </label>
              <select
                id="weeklyBudget"
                name="weeklyBudget"
                required
                aria-required="true"
                value={values.weeklyBudget}
                onChange={(e) => update("weeklyBudget", e.target.value)}
                className={inputClassesFor("weeklyBudget")}
                {...ariaPropsFor("weeklyBudget")}
              >
                <option value="" disabled>
                  Select a range
                </option>
                {BUDGET_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              {renderFieldError("weeklyBudget")}
            </div>

            <div>
              <label htmlFor="about" className={labelClasses}>
                Tell us a little about you
              </label>
              <textarea
                id="about"
                name="about"
                rows={4}
                value={values.about}
                onChange={(e) => update("about", e.target.value)}
                placeholder="Occupation, what you are looking for in a home, anything else worth knowing."
                className={`${inputClassesFor("about")} resize-y`}
                {...ariaPropsFor("about")}
              />
              {renderFieldError("about")}
            </div>

            {status.kind === "error" ? (
              <div
                role="alert"
                className="bg-ink/5 border border-ink/15 text-ink p-4 font-sans text-sm"
              >
                {status.message}
              </div>
            ) : null}

            <div className="pt-2">
              <button
                type="submit"
                disabled={submitting}
                className="bg-forest text-bone px-8 py-4 font-sans text-sm tracking-[0.2em] uppercase hover:bg-ink disabled:opacity-50 disabled:cursor-not-allowed focus-visible:ring-2 focus-visible:ring-brass focus-visible:ring-offset-2 focus-visible:ring-offset-bone transition-colors"
              >
                {submitting ? "Sending..." : "Register interest"}
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
