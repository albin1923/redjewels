"use client";

import React, { useState } from "react";
import { CheckCircle2, Loader2, Send, AlertCircle } from "lucide-react";
import { COMPANY_INFO, DivisionKey } from "@/lib/data";

interface FieldDef {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "select";
  placeholder?: string;
  required?: boolean;
  options?: string[];
}

interface EnquiryFormProps {
  source: DivisionKey;
  defaultDivision: string;
  submitLabel: string;
  successTitle: string;
  successMessage: string;
  fields: FieldDef[];
  messagePlaceholder: string;
  messageRequired?: boolean;
}

export function EnquiryForm({
  source,
  defaultDivision,
  submitLabel,
  successTitle,
  successMessage,
  fields,
  messagePlaceholder,
  messageRequired = true,
}: EnquiryFormProps) {
  const [values, setValues] = useState<Record<string, string>>(() => {
    const init: Record<string, string> = {};
    for (const f of fields) {
      init[f.name] = f.options?.[0] ?? "";
    }
    return init;
  });
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [receiptId, setReceiptId] = useState<string | null>(null);

  const handleChange = (name: string, val: string) => {
    setValues((prev) => ({ ...prev, [name]: val }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    const name = values.name || values.playerName || values.clientName || "";
    const email = values.email || "";
    const phone = values.phone || "";
    const division = values.division || defaultDivision;

    const meta: Record<string, string> = {};
    for (const [k, v] of Object.entries(values)) {
      if (!["name", "playerName", "clientName", "email", "phone", "division"].includes(k) && v) {
        meta[k] = v;
      }
    }

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source,
          division,
          name,
          email,
          phone,
          subject: values.projectType || values.ageGroup || division,
          meta,
          message,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to submit right now.");
      } else {
        setReceiptId(data.enquiry?.id || "LOGGED");
      }
    } catch {
      setError("Network error. Please try again or reach us on WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  };

  if (receiptId) {
    return (
      <div className="py-12 text-center space-y-4 animate-scale-in">
        <div className="mx-auto flex h-14 w-14 items-center justify-center border border-red-500/40 bg-red-600/10">
          <CheckCircle2 className="h-7 w-7 text-red-500" />
        </div>
        <div>
          <span className="font-mono-tech inline-block border border-zinc-700 bg-zinc-900 px-3 py-1 text-[10px] uppercase tracking-widest text-zinc-300">
            Ref · {receiptId}
          </span>
          <h3 className="font-display mt-4 text-xl font-bold uppercase text-white">
            {successTitle}
          </h3>
          <p className="mt-2 mx-auto max-w-md text-sm leading-relaxed text-zinc-400">
            {successMessage}
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-3 pt-4">
          <a
            href={`mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
              `[${defaultDivision}] Enquiry (${receiptId})`
            )}&body=${encodeURIComponent(message)}`}
            className="clip-bevel-sm bg-red-600 px-5 py-2.5 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-red-500"
          >
            Email Copy
          </a>
          <button
            type="button"
            onClick={() => {
              setReceiptId(null);
              setMessage("");
            }}
            className="border border-zinc-700 bg-zinc-900 px-5 py-2.5 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-zinc-200 transition hover:border-zinc-500"
          >
            Submit Another
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {error && (
        <div className="flex items-center gap-2.5 border border-red-500/40 bg-red-600/10 px-4 py-3 text-xs text-red-300">
          <AlertCircle className="h-4 w-4 shrink-0 text-red-400" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        {fields.map((field) => (
          <div
            key={field.name}
            className={
              fields.length % 2 === 1 && field === fields[fields.length - 1]
                ? "sm:col-span-2"
                : ""
            }
          >
            <label className="font-mono-tech mb-1.5 block text-[10px] font-medium uppercase tracking-[0.2em] text-zinc-400">
              {field.label}
              {field.required && <span className="ml-1 text-red-500">*</span>}
            </label>
            {field.type === "select" ? (
              <select
                value={values[field.name] ?? ""}
                onChange={(e) => handleChange(field.name, e.target.value)}
                className="w-full border border-zinc-800 bg-[#08080b] px-4 py-3 text-sm text-zinc-100 transition focus:border-red-500 focus:outline-none"
              >
                {field.options?.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            ) : (
              <input
                type={field.type || "text"}
                required={field.required}
                value={values[field.name] ?? ""}
                onChange={(e) => handleChange(field.name, e.target.value)}
                placeholder={field.placeholder}
                className="w-full border border-zinc-800 bg-[#08080b] px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-600 transition focus:border-red-500 focus:outline-none"
              />
            )}
          </div>
        ))}
      </div>

      <div>
        <label className="font-mono-tech mb-1.5 block text-[10px] font-medium uppercase tracking-[0.2em] text-zinc-400">
          Details / Message {messageRequired && <span className="text-red-500">*</span>}
        </label>
        <textarea
          rows={4}
          required={messageRequired}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={messagePlaceholder}
          className="w-full border border-zinc-800 bg-[#08080b] px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-600 transition focus:border-red-500 focus:outline-none"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="clip-bevel-sm inline-flex w-full items-center justify-center gap-2 bg-red-600 px-6 py-4 font-mono-tech text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-red-500 disabled:opacity-60"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Submitting...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            {submitLabel}
          </>
        )}
      </button>
    </form>
  );
}
