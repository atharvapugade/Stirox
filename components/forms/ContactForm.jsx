"use client";

import { useState } from "react";
import { CheckCircle2, AlertCircle, Loader2, Send } from "lucide-react";
import { services } from "@/lib/data/services";

const BUDGET_OPTIONS = [
  "Prefer not to say / Exploratory",
  "Under $5,000 (or equivalent)",
  "$5,000 – $15,000",
  "$15,000 – $50,000",
  "$50,000+",
];

const INITIAL_FORM = {
  name: "",
  email: "",
  phone: "",
  company: "",
  service: "",
  budget: "",
  description: "",
  website: "",
};

export function ContactForm() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState({});
  const [status, setStatus] = useState({ type: "idle", message: "", referenceId: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const validateClient = () => {
    const errs = {};
    if (form.name.trim().length < 2) errs.name = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      errs.email = "Please enter a valid business email.";
    if (form.phone.trim().length < 7)
      errs.phone = "Please enter a valid phone number.";
    if (form.company.trim().length < 2)
      errs.company = "Please enter your company name.";
    if (!form.service) errs.service = "Please select a service.";
    if (form.description.trim().length < 15)
      errs.description = "Please describe your project (minimum 15 characters).";
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      setStatus({
        type: "error",
        message: "Please complete the highlighted fields before submitting.",
        referenceId: "",
      });
      return;
    }

    setStatus({ type: "loading", message: "", referenceId: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        if (data.errors) setFieldErrors(data.errors);
        setStatus({
          type: "error",
          message:
            data.message || "Unable to submit your inquiry. Please try again.",
          referenceId: "",
        });
        return;
      }

      setStatus({
        type: "success",
        message: data.message,
        referenceId: data.referenceId || "",
      });
      setForm(INITIAL_FORM);
      setFieldErrors({});
    } catch {
      setStatus({
        type: "error",
        message:
          "Network error while sending your message. Please verify your connection and retry.",
        referenceId: "",
      });
    }
  };

  const inputBase =
    "w-full rounded-xl border bg-alabaster px-3.5 py-2.5 text-sm text-ink placeholder:text-subtle focus:bg-white focus:outline-none focus:ring-2 focus:ring-ink/20 transition-colors";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-line bg-white p-6 sm:p-8 space-y-5 shadow-sm"
    >
      <div className="border-b border-line pb-4">
        <h2 className="font-display text-2xl font-semibold text-ink">
          Tell Us About Your Project
        </h2>
        <p className="mt-1 text-sm text-muted">
          Share your goals and requirements. Fields marked with * are required.
        </p>
      </div>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Leave this field empty</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={handleChange}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="name"
            className="block text-xs font-mono uppercase tracking-wider text-muted mb-2"
          >
            Full Name *
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            placeholder="Your full name"
            value={form.name}
            onChange={handleChange}
            className={`${inputBase} ${
              fieldErrors.name ? "border-red-500" : "border-line"
            }`}
          />
          {fieldErrors.name && (
            <p className="mt-1.5 text-xs text-red-600">{fieldErrors.name}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-xs font-mono uppercase tracking-wider text-muted mb-2"
          >
            Business Email *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="name@company.com"
            value={form.email}
            onChange={handleChange}
            className={`${inputBase} ${
              fieldErrors.email ? "border-red-500" : "border-line"
            }`}
          />
          {fieldErrors.email && (
            <p className="mt-1.5 text-xs text-red-600">{fieldErrors.email}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block text-xs font-mono uppercase tracking-wider text-muted mb-2"
          >
            Phone Number *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            placeholder="+91 98XXX XXXXX"
            value={form.phone}
            onChange={handleChange}
            className={`${inputBase} ${
              fieldErrors.phone ? "border-red-500" : "border-line"
            }`}
          />
          {fieldErrors.phone && (
            <p className="mt-1.5 text-xs text-red-600">{fieldErrors.phone}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="company"
            className="block text-xs font-mono uppercase tracking-wider text-muted mb-2"
          >
            Company Name *
          </label>
          <input
            id="company"
            name="company"
            type="text"
            required
            placeholder="Organization or startup name"
            value={form.company}
            onChange={handleChange}
            className={`${inputBase} ${
              fieldErrors.company ? "border-red-500" : "border-line"
            }`}
          />
          {fieldErrors.company && (
            <p className="mt-1.5 text-xs text-red-600">{fieldErrors.company}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="service"
            className="block text-xs font-mono uppercase tracking-wider text-muted mb-2"
          >
            Service Interested In *
          </label>
          <select
            id="service"
            name="service"
            required
            value={form.service}
            onChange={handleChange}
            className={`${inputBase} ${
              fieldErrors.service ? "border-red-500" : "border-line"
            }`}
          >
            <option value="">Select a service...</option>
            {services.map((s) => (
              <option key={s.slug} value={s.title}>
                {s.title}
              </option>
            ))}
            <option value="Multiple Services / Custom Partnership">
              Multiple Services / Custom Partnership
            </option>
          </select>
          {fieldErrors.service && (
            <p className="mt-1.5 text-xs text-red-600">{fieldErrors.service}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="budget"
            className="block text-xs font-mono uppercase tracking-wider text-muted mb-2"
          >
            Project Budget (Optional)
          </label>
          <select
            id="budget"
            name="budget"
            value={form.budget}
            onChange={handleChange}
            className={`${inputBase} border-line`}
          >
            <option value="">Select estimated range (optional)</option>
            {BUDGET_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="description"
          className="block text-xs font-mono uppercase tracking-wider text-muted mb-2"
        >
          Project Description *
        </label>
        <textarea
          id="description"
          name="description"
          rows={5}
          required
          placeholder="Outline your business objectives, key workflows, or target timeline..."
          value={form.description}
          onChange={handleChange}
          className={`${inputBase} ${
            fieldErrors.description ? "border-red-500" : "border-line"
          }`}
        />
        {fieldErrors.description && (
          <p className="mt-1.5 text-xs text-red-600">
            {fieldErrors.description}
          </p>
        )}
      </div>

      {status.type === "error" && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-red-800"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
          <span>{status.message}</span>
        </div>
      )}

      {status.type === "success" && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
        >
          <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-emerald-600" />
          <div>
            <p className="font-medium">{status.message}</p>
            {status.referenceId && (
              <p className="mt-1 text-xs font-mono text-emerald-700">
                Reference ID: {status.referenceId}
              </p>
            )}
          </div>
        </div>
      )}

      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-xs text-subtle">
          Protected against automated spam. Your details remain confidential.
        </p>

        <button
          type="submit"
          disabled={status.type === "loading"}
          className="inline-flex w-full sm:w-auto min-h-[48px] items-center justify-center gap-2 rounded-full bg-ink px-7 py-3 text-sm font-semibold text-white transition-all hover:bg-ink/90 disabled:opacity-60 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-ink/40"
        >
          {status.type === "loading" ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Sending Inquiry...</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              <span>Send Inquiry</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
