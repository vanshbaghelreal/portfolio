"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<"idle" | "copied" | "error">("idle");
  const timerRef = useRef(0);

  useEffect(() => {
    return () => window.clearTimeout(timerRef.current);
  }, []);

  const copy = async () => {
    try {
      if (!navigator.clipboard) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(email);
      setState("copied");
    } catch {
      setState("error");
    }
    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setState("idle"), 2200);
  };

  return (
    <div className="copy-email">
      <span className="mono copy-email__label">EMAIL / DIRECT</span>
      <div className="copy-email__row">
        <a
          href={`mailto:${email}`}
          className="copy-email__address"
          data-cursor="default"
        >
          {email}
        </a>
        <button
          type="button"
          className="copy-email__button mono"
          onClick={copy}
          aria-label={`Copy email address ${email}`}
          data-cursor="copy"
        >
          {state === "copied" ? (
            <Check size={15} strokeWidth={1.7} aria-hidden="true" />
          ) : (
            <Copy size={15} strokeWidth={1.6} aria-hidden="true" />
          )}
          <span>{state === "copied" ? "Copied" : "Copy"}</span>
        </button>
      </div>
      <span className="sr-only" role="status" aria-live="polite">
        {state === "copied"
          ? "Email address copied to clipboard."
          : state === "error"
            ? "Could not copy automatically. Select the address to copy it."
            : ""}
      </span>
    </div>
  );
}
