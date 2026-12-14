"use client";

import { useState, type FormEvent } from "react";
import { signup } from "@/content";

type Status = "idle" | "loading" | "success" | "error" | "missing";

export function SignupForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

    if (!endpoint || endpoint.includes("your-form-id")) {
      setStatus("missing");
      setMessage(signup.missingEndpoint);
      return;
    }

    const data = new FormData(form);
    const consent = data.get("consent");
    if (consent !== "yes") {
      setStatus("error");
      setMessage("Please confirm you agree to receive emails about the Beta.");
      return;
    }

    setStatus("loading");
    setMessage("");

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });

      if (!response.ok) {
        throw new Error("Request failed");
      }

      form.reset();
      setStatus("success");
      setMessage(signup.success);
    } catch {
      setStatus("error");
      setMessage(signup.error);
    }
  }

  const fields = signup.fields;
  const busy = status === "loading";

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-5"
      noValidate
      aria-describedby={message ? "signup-status" : undefined}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block space-y-2">
          <span className="text-sm font-medium text-zinc-200">
            {fields.firstName.label}
            <span className="text-violet-300"> *</span>
          </span>
          <input
            name="firstName"
            type="text"
            required
            autoComplete="given-name"
            placeholder={fields.firstName.placeholder}
            className="field"
            disabled={busy}
          />
        </label>

        <label className="block space-y-2">
          <span className="text-sm font-medium text-zinc-200">
            {fields.email.label}
            <span className="text-violet-300"> *</span>
          </span>
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder={fields.email.placeholder}
            className="field"
            disabled={busy}
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block space-y-2">
          <span className="text-sm font-medium text-zinc-200">
            {fields.businessName.label}
          </span>
          <input
            name="businessName"
            type="text"
            autoComplete="organization"
            placeholder={fields.businessName.placeholder}
            className="field"
            disabled={busy}
          />
        </label>

        <label className="block space-y-2">
          <span className="text-sm font-medium text-zinc-200">
            {fields.businessType.label}
          </span>
          <select
            name="businessType"
            className="field"
            defaultValue=""
            disabled={busy}
          >
            <option value="" disabled>
              {fields.businessType.placeholder}
            </option>
            {fields.businessType.options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4">
        <input
          name="consent"
          type="checkbox"
          value="yes"
          required
          className="mt-1 h-4 w-4 shrink-0 rounded border-white/20 bg-transparent text-violet-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
          disabled={busy}
        />
        <span className="text-sm leading-relaxed text-zinc-300">
          {signup.consent}
          <span className="text-violet-300"> *</span>
        </span>
      </label>

      <button
        type="submit"
        className="btn-primary w-full justify-center sm:w-auto"
        disabled={busy}
      >
        {busy ? "Sending…" : signup.submit}
      </button>

      <div
        id="signup-status"
        role="status"
        aria-live="polite"
        className={
          status === "success"
            ? "text-sm text-emerald-300"
            : status === "error" || status === "missing"
              ? "text-sm text-rose-300"
              : "sr-only"
        }
      >
        {message}
      </div>
    </form>
  );
}
