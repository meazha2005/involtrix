"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Lock,
  Send,
} from "lucide-react";
import {
  BUDGET_OPTIONS,
  SERVICE_OPTIONS,
  TIMELINE_OPTIONS,
} from "@/lib/constants";

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  budgetRange: string;
  timeline: string;
  subject: string;
  message: string;
  website: string; // honeypot
}

const INITIAL_FORM: FormState = {
  fullName: "",
  email: "",
  phone: "",
  company: "",
  service: SERVICE_OPTIONS[0],
  budgetRange: "",
  timeline: "",
  subject: "",
  message: "",
  website: "",
};

export function ContactForm() {
  const searchParams = useSearchParams();
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [errorBanner, setErrorBanner] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const requested = searchParams.get("service");
    if (
      requested &&
      (SERVICE_OPTIONS as readonly string[]).includes(requested)
    ) {
      setForm((prev) => ({ ...prev, service: requested }));
    }
  }, [searchParams]);

  const updateField = (key: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
    if (errorBanner) setErrorBanner(null);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorBanner(null);
    setFieldErrors({});
    setSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        if (data.fieldErrors && typeof data.fieldErrors === "object") {
          setFieldErrors(data.fieldErrors);
        }
        setErrorBanner(
          data.error ?? "Unable to submit your enquiry. Please try again."
        );
        return;
      }

      setSubmittedRef(data.referenceCode ?? "IVX-SUBMITTED");
      setForm(INITIAL_FORM);
    } catch {
      setErrorBanner(
        "Network error while sending your enquiry. Please check your connection and try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const copyRef = async () => {
    if (!submittedRef) return;
    try {
      await navigator.clipboard.writeText(submittedRef);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  const inputBase = (hasError?: boolean) =>
    `w-full rounded-xl border bg-white px-4 py-3 text-sm text-[#031430] placeholder:text-[#94a3b8] transition focus:outline-none focus:ring-4 ${
      hasError
        ? "border-rose-400 focus:border-rose-500 focus:ring-rose-500/10"
        : "border-[#dbe5f3] hover:border-[#b7cce8] focus:border-[#0264E2] focus:ring-[#00AFFF]/15"
    }`;

  return (
    <div className="relative overflow-hidden rounded-3xl border border-[#dfe8f6] bg-white p-6 shadow-[0_24px_64px_-32px_rgba(3,20,48,0.18)] sm:p-9">
      <div className="h-1 inset-x-0 top-0 absolute bg-brand-gradient-h" />

      <AnimatePresence mode="wait">
        {submittedRef ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            className="flex flex-col items-center py-10 text-center"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-brand-glow">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h2 className="mt-6 font-display text-2xl font-bold text-[#031430]">
              Enquiry Received
            </h2>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-[#516178]">
              Thank you for reaching out to Involtrix Technology. A senior
              hardware engineer will review your brief and follow up within 1
              business day.
            </p>

            <div className="mt-6 flex items-center gap-3 rounded-2xl border border-[#dbe7f6] bg-[#f7faff] px-5 py-3">
              <div className="text-left">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#64748b]">
                  Reference ID
                </p>
                <p className="font-mono text-base font-bold text-[#0264E2]">
                  {submittedRef}
                </p>
              </div>
              <button
                type="button"
                onClick={copyRef}
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#d6e3f5] bg-white text-[#3a4a63] transition hover:border-[#00AFFF] hover:text-[#0264E2]"
                aria-label="Copy reference code"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-emerald-600" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>

            <button
              type="button"
              onClick={() => setSubmittedRef(null)}
              className="mt-8 rounded-full border border-[#d8e3f2] bg-white px-6 py-2.5 text-sm font-semibold text-[#031430] transition hover:border-[#00AFFF] hover:text-[#0264E2]"
            >
              Submit Another Enquiry
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit}
            noValidate
            className="space-y-5"
          >
            <div>
              <h2 className="font-display text-2xl font-bold text-[#031430]">
                Tell us about your hardware project
              </h2>
              <p className="mt-1 text-sm text-[#516178]">
                Fields marked with * are required. Protected under strict
                confidentiality.
              </p>
            </div>

            {errorBanner && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{errorBanner}</span>
              </div>
            )}

            {/* Honeypot hidden from human users */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="website">Website</label>
              <input
                id="website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={form.website}
                onChange={(e) => updateField("website", e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="fullName"
                  className="mb-1.5 block text-xs font-semibold text-[#0f2547]"
                >
                  Full Name *
                </label>
                <input
                  id="fullName"
                  type="text"
                  required
                  maxLength={120}
                  value={form.fullName}
                  onChange={(e) => updateField("fullName", e.target.value)}
                  placeholder="Alex Rivera"
                  className={inputBase(Boolean(fieldErrors.fullName))}
                />
                {fieldErrors.fullName && (
                  <p className="mt-1 text-xs text-rose-600">
                    {fieldErrors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-xs font-semibold text-[#0f2547]"
                >
                  Work Email *
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  maxLength={180}
                  value={form.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  placeholder="alex@company.com"
                  className={inputBase(Boolean(fieldErrors.email))}
                />
                {fieldErrors.email && (
                  <p className="mt-1 text-xs text-rose-600">
                    {fieldErrors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="phone"
                  className="mb-1.5 block text-xs font-semibold text-[#0f2547]"
                >
                  Phone / WhatsApp
                </label>
                <input
                  id="phone"
                  type="tel"
                  maxLength={40}
                  value={form.phone}
                  onChange={(e) => updateField("phone", e.target.value)}
                  placeholder="+1 (555) 234-5678"
                  className={inputBase(Boolean(fieldErrors.phone))}
                />
                {fieldErrors.phone && (
                  <p className="mt-1 text-xs text-rose-600">
                    {fieldErrors.phone}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="company"
                  className="mb-1.5 block text-xs font-semibold text-[#0f2547]"
                >
                  Company / Organization
                </label>
                <input
                  id="company"
                  type="text"
                  maxLength={150}
                  value={form.company}
                  onChange={(e) => updateField("company", e.target.value)}
                  placeholder="Acme Robotics Inc."
                  className={inputBase(Boolean(fieldErrors.company))}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="sm:col-span-1">
                <label
                  htmlFor="service"
                  className="mb-1.5 block text-xs font-semibold text-[#0f2547]"
                >
                  Service Needed *
                </label>
                <select
                  id="service"
                  required
                  value={form.service}
                  onChange={(e) => updateField("service", e.target.value)}
                  className={inputBase(Boolean(fieldErrors.service))}
                >
                  {SERVICE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
                {fieldErrors.service && (
                  <p className="mt-1 text-xs text-rose-600">
                    {fieldErrors.service}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="budgetRange"
                  className="mb-1.5 block text-xs font-semibold text-[#0f2547]"
                >
                  Estimated Budget
                </label>
                <select
                  id="budgetRange"
                  value={form.budgetRange}
                  onChange={(e) => updateField("budgetRange", e.target.value)}
                  className={inputBase()}
                >
                  <option value="">Select range</option>
                  {BUDGET_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="timeline"
                  className="mb-1.5 block text-xs font-semibold text-[#0f2547]"
                >
                  Target Timeline
                </label>
                <select
                  id="timeline"
                  value={form.timeline}
                  onChange={(e) => updateField("timeline", e.target.value)}
                  className={inputBase()}
                >
                  <option value="">Select timeline</option>
                  {TIMELINE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="subject"
                className="mb-1.5 block text-xs font-semibold text-[#0f2547]"
              >
                Project Subject *
              </label>
              <input
                id="subject"
                type="text"
                required
                maxLength={180}
                value={form.subject}
                onChange={(e) => updateField("subject", e.target.value)}
                placeholder="e.g., 6-layer STM32 industrial IoT controller PCB + enclosure"
                className={inputBase(Boolean(fieldErrors.subject))}
              />
              {fieldErrors.subject && (
                <p className="mt-1 text-xs text-rose-600">
                  {fieldErrors.subject}
                </p>
              )}
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label
                  htmlFor="message"
                  className="text-xs font-semibold text-[#0f2547]"
                >
                  Technical Requirements &amp; Goals *
                </label>
                <span className="font-mono text-[10px] text-[#94a3b8]">
                  {form.message.length}/4000
                </span>
              </div>
              <textarea
                id="message"
                required
                rows={5}
                maxLength={4000}
                value={form.message}
                onChange={(e) => updateField("message", e.target.value)}
                placeholder="Share key specs, power/wireless needs, current stage (concept, existing schematic, EVT), or target production quantity..."
                className={`${inputBase(Boolean(fieldErrors.message))} resize-y`}
              />
              {fieldErrors.message && (
                <p className="mt-1 text-xs text-rose-600">
                  {fieldErrors.message}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="inline-flex items-center gap-1.5 text-xs text-[#64748b]">
                <Lock className="h-3.5 w-3.5 text-[#0264E2]" />
                Encrypted in transit · Stored securely
              </p>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-gradient px-8 py-3.5 text-sm font-semibold text-white shadow-brand-glow transition hover:brightness-105 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-65"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending Enquiry...
                  </>
                ) : (
                  <>
                    Send Enquiry
                    <Send className="h-4 w-4" />
                  </>
                )}
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
