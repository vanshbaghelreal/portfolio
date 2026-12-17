"use client";

import Link from "next/link";
import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { AlertCircle, ArrowUpRight, Check, Send } from "lucide-react";
import type { ContactFieldErrors, ContactFieldName } from "@/lib/contact-schema";
import { ButtonLoader } from "@/components/loading/button-loader";
import { cn } from "@/lib/utils";

type FormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
  consent: boolean;
  company: string;
};

type Status = "idle" | "submitting" | "success" | "error" | "fallback";

type ApiResponse = {
  ok: boolean;
  message?: string;
  code?: string;
  fallbackEmail?: string;
  fieldErrors?: ContactFieldErrors;
};

const INITIAL: FormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
  consent: false,
  company: "",
};

const FIELD_ORDER: ContactFieldName[] = [
  "name",
  "email",
  "subject",
  "message",
  "consent",
];

export function ContactForm() {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [errors, setErrors] = useState<ContactFieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [notice, setNotice] = useState("");
  const [fallbackEmail, setFallbackEmail] = useState("");
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status === "error" || status === "fallback") {
      statusRef.current?.focus();
    }
  }, [status]);

  const update =
    (field: keyof FormState) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const target = event.target;
      const value =
        target instanceof HTMLInputElement && target.type === "checkbox"
          ? target.checked
          : target.value;
      setForm((previous) => ({ ...previous, [field]: value }));
      if (field !== "company" && field !== "consent") {
        setErrors((previous) => ({ ...previous, [field]: undefined }));
      }
      if (status === "error" || status === "fallback") {
        setStatus("idle");
        setNotice("");
      }
    };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "submitting") return;
    setStatus("submitting");
    setNotice("");
    setErrors({});
    setFallbackEmail("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await response.json().catch(() => null)) as
        | ApiResponse
        | null;

      if (response.ok && data?.ok) {
        setStatus("success");
        setNotice(
          data.message ||
            "Message accepted by the mail service. Thanks for reaching out.",
        );
        setForm(INITIAL);
        return;
      }

      if (response.status === 503) {
        setStatus("fallback");
        setNotice(
          data?.message ||
            "Email delivery is not configured yet, so nothing was sent.",
        );
        setFallbackEmail(data?.fallbackEmail || "");
        return;
      }

      setStatus("error");
      setNotice(
        data?.message ||
          "The message could not be sent. Nothing was submitted. Please try again.",
      );
      if (data?.fieldErrors) {
        setErrors(data.fieldErrors);
        const firstInvalid = FIELD_ORDER.find((field) => data.fieldErrors?.[field]);
        if (firstInvalid) {
          window.requestAnimationFrame(() => {
            document.getElementById(`contact-${firstInvalid}`)?.focus();
          });
        }
      }
    } catch {
      setStatus("error");
      setNotice(
        "The request could not reach the server, so nothing was sent. Check your connection and try again.",
      );
    }
  };

  const fieldDescribedBy = (field: ContactFieldName, hint?: string) => {
    const ids: string[] = [];
    if (hint) ids.push(`contact-${field}-hint`);
    if (errors[field]) ids.push(`contact-${field}-error`);
    return ids.length ? ids.join(" ") : undefined;
  };

  return (
    <form
      className="contact-form"
      onSubmit={handleSubmit}
      noValidate
      aria-busy={status === "submitting"}
    >
      <div className="contact-form__head">
        <p className="mono contact-form__kicker">SEND A MESSAGE / 01</p>
        <p className="contact-form__intro">
          Share a little context and I&apos;ll get back to you. Fields marked
          with <span aria-hidden="true">*</span> are required.
        </p>
      </div>

      <div
        ref={statusRef}
        tabIndex={-1}
        className={cn(
          "contact-form__notice",
          (status === "error" || status === "fallback") && "is-visible",
        )}
        role={status === "error" || status === "fallback" ? "alert" : undefined}
        aria-live="polite"
      >
        {status === "error" || status === "fallback" ? (
          <>
            <AlertCircle size={18} strokeWidth={1.6} aria-hidden="true" />
            <div>
              <p>{notice}</p>
              {status === "fallback" && fallbackEmail && (
                <a
                  href={`mailto:${fallbackEmail}`}
                  className="contact-form__fallback-link"
                >
                  Email {fallbackEmail} directly
                  <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
                </a>
              )}
              {status === "fallback" && !fallbackEmail && (
                <p className="contact-form__fallback-note">
                  Use the GitHub or LinkedIn links beside this form while direct
                  email is being verified.
                </p>
              )}
            </div>
          </>
        ) : null}
      </div>

      {status === "success" && (
        <div className="contact-form__success" role="status" aria-live="polite">
          <span className="contact-form__success-icon" aria-hidden="true">
            <Check size={18} strokeWidth={1.8} />
          </span>
          <div>
            <p className="contact-form__success-title">Message accepted.</p>
            <p>{notice}</p>
          </div>
        </div>
      )}

      <div className="contact-form__row">
        <div className="field">
          <label htmlFor="contact-name" className="field__label mono">
            Name <span aria-hidden="true">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            value={form.name}
            onChange={update("name")}
            placeholder="Your name"
            autoComplete="name"
            required
            maxLength={80}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={fieldDescribedBy("name")}
            className={cn("field__input", errors.name && "has-error")}
          />
          {errors.name && (
            <p className="field__error" id="contact-name-error">
              {errors.name}
            </p>
          )}
        </div>

        <div className="field">
          <label htmlFor="contact-email" className="field__label mono">
            Email <span aria-hidden="true">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            value={form.email}
            onChange={update("email")}
            placeholder="you@example.com"
            autoComplete="email"
            inputMode="email"
            required
            maxLength={160}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={fieldDescribedBy("email")}
            className={cn("field__input", errors.email && "has-error")}
          />
          {errors.email && (
            <p className="field__error" id="contact-email-error">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="field">
        <label htmlFor="contact-subject" className="field__label mono">
          Subject <span aria-hidden="true">*</span>
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          value={form.subject}
          onChange={update("subject")}
          placeholder="What would you like to talk about?"
          autoComplete="off"
          required
          maxLength={120}
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={fieldDescribedBy("subject")}
          className={cn("field__input", errors.subject && "has-error")}
        />
        {errors.subject && (
          <p className="field__error" id="contact-subject-error">
            {errors.subject}
          </p>
        )}
      </div>

      <div className="field">
        <div className="field__label-row">
          <label htmlFor="contact-message" className="field__label mono">
            Message <span aria-hidden="true">*</span>
          </label>
          <span className="field__count mono" id="contact-message-hint">
            {form.message.length} / 4000
          </span>
        </div>
        <textarea
          id="contact-message"
          name="message"
          value={form.message}
          onChange={update("message")}
          placeholder="Tell me about the idea, project or question."
          rows={6}
          required
          maxLength={4000}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={fieldDescribedBy("message", "contact-message-hint")}
          className={cn("field__input field__textarea", errors.message && "has-error")}
        />
        {errors.message && (
          <p className="field__error" id="contact-message-error">
            {errors.message}
          </p>
        )}
      </div>

      <div className="contact-form__hp" aria-hidden="true">
        <label htmlFor="contact-company">Company (leave this field empty)</label>
        <input
          id="contact-company"
          name="company"
          type="text"
          value={form.company}
          onChange={update("company")}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="field field--check">
        <label htmlFor="contact-consent" className="field__check-label">
          <input
            id="contact-consent"
            name="consent"
            type="checkbox"
            checked={form.consent}
            onChange={update("consent")}
            required
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={fieldDescribedBy("consent")}
            className="field__checkbox"
          />
          <span>
            I agree that these details may be used to reply to my message. See
            the{" "}
            <Link href="/privacy" target="_blank" rel="noopener noreferrer">
              privacy notice
            </Link>
            . <span aria-hidden="true">*</span>
          </span>
        </label>
        {errors.consent && (
          <p className="field__error" id="contact-consent-error">
            {errors.consent}
          </p>
        )}
      </div>

      <div className="contact-form__foot">
        <button
          type="submit"
          className="btn btn--primary contact-form__submit"
          disabled={status === "submitting"}
          data-cursor="default"
        >
          {status === "submitting" ? (
            <ButtonLoader label="Sending" />
          ) : (
            <>
              Send message
              <Send size={15} strokeWidth={1.6} aria-hidden="true" />
            </>
          )}
        </button>
        <p className="contact-form__privacy mono">
          VALIDATED ON THE SERVER. NO TRACKING PIXELS.
        </p>
      </div>
    </form>
  );
}
