"use client";

import { useMemo, useRef, useState, type ReactNode } from "react";
import { Check, Copy, ScanLine } from "lucide-react";

type FindingType = "email" | "ip" | "phone" | "token";

type Finding = {
  start: number;
  end: number;
  type: FindingType;
  text: string;
};

const TYPE_LABELS: Record<FindingType, string> = {
  email: "Email address",
  ip: "IPv4-like address",
  phone: "Phone-like number",
  token: "Token-like string",
};

const PATTERN =
  /([A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,})|(\b(?:\d{1,3}\.){3}\d{1,3}\b)|(\b(?:(?:sk|pk|ghp|gho|xox[baprs])_[A-Za-z0-9_-]{10,}|[A-Za-z0-9_-]{32,})\b)|((?:\+?\d{1,3}[\s.-]?)?(?:\(\d{2,4}\)|\d{3,4})[\s.-]\d{3,4}(?:[\s.-]\d{3,4})?)/gi;

const FINDING_TYPES: FindingType[] = ["email", "ip", "token", "phone"];

const SAMPLE = `Hi team,

You can reach the test inbox at hello@example.com or on +91 98765 43210.
The staging host for this exercise is 10.20.30.40.
Test token: ghp_exampleToken1234567890 (fake value for this demo).

I am sharing this draft to check what should be removed before it goes out.`;

function findPatterns(text: string): Finding[] {
  const findings: Finding[] = [];
  const regex = new RegExp(PATTERN.source, PATTERN.flags);
  let match: RegExpExecArray | null;

  while ((match = regex.exec(text)) !== null) {
    const current = match;
    const type = FINDING_TYPES.find((_, index) =>
      Boolean(current[index + 1]),
    );
    if (!type) continue;
    if (current[0].trim().length === 0) continue;
    findings.push({
      start: current.index,
      end: current.index + current[0].length,
      type,
      text: current[0],
    });
    if (current[0].length === 0) regex.lastIndex += 1;
  }

  return findings;
}

function buildRedacted(text: string, findings: Finding[]): string {
  if (findings.length === 0) return text;
  let result = "";
  let cursor = 0;
  for (const finding of findings) {
    result += text.slice(cursor, finding.start);
    result += `[REDACTED:${finding.type.toUpperCase()}]`;
    cursor = finding.end;
  }
  result += text.slice(cursor);
  return result;
}

export function PatternLens() {
  const [text, setText] = useState(SAMPLE);
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(0);

  const findings = useMemo(() => findPatterns(text), [text]);
  const redacted = useMemo(() => buildRedacted(text, findings), [findings, text]);

  const counts = useMemo(() => {
    const base: Record<FindingType, number> = {
      email: 0,
      ip: 0,
      phone: 0,
      token: 0,
    };
    findings.forEach((finding) => {
      base[finding.type] += 1;
    });
    return base;
  }, [findings]);

  const highlighted = useMemo(() => {
    if (findings.length === 0) return text;
    const parts: ReactNode[] = [];
    let cursor = 0;
    findings.forEach((finding, index) => {
      if (finding.start > cursor) {
        parts.push(text.slice(cursor, finding.start));
      }
      parts.push(
        <mark
          key={`${finding.start}-${index}`}
          className={`lens-mark lens-mark--${finding.type}`}
          title={TYPE_LABELS[finding.type]}
        >
          {finding.text}
        </mark>,
      );
      cursor = finding.end;
    });
    if (cursor < text.length) parts.push(text.slice(cursor));
    return parts;
  }, [findings, text]);

  const copyRedacted = async () => {
    try {
      await navigator.clipboard.writeText(redacted);
      setCopied(true);
      window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="lens">
      <div className="lens__privacy mono">
        <ScanLine size={15} strokeWidth={1.6} aria-hidden="true" />
        LOCAL ONLY / NOTHING LEAVES THIS BROWSER TAB
      </div>

      <div className="lens__grid">
        <div className="lens__pane">
          <div className="lens__pane-head">
            <label htmlFor="lens-input" className="mono">
              Text to check
            </label>
            <span className="mono lens__count">
              {text.length} chars · {findings.length}{" "}
              {findings.length === 1 ? "match" : "matches"}
            </span>
          </div>
          <textarea
            id="lens-input"
            className="lens__input"
            value={text}
            onChange={(event) => setText(event.target.value)}
            spellCheck={false}
            rows={13}
            maxLength={8000}
            placeholder="Paste text here to check for common sensitive patterns…"
          />
          <div className="lens__actions">
            <button
              type="button"
              className="btn btn--ghost btn--small"
              onClick={() => setText("")}
            >
              Clear
            </button>
            <button
              type="button"
              className="btn btn--ghost btn--small"
              onClick={() => setText(SAMPLE)}
            >
              Load sample
            </button>
          </div>
        </div>

        <div className="lens__pane">
          <div className="lens__pane-head">
            <span className="mono">Preview</span>
            <span className="mono lens__count">
              {counts.email} email · {counts.ip} IP · {counts.phone} phone ·{" "}
              {counts.token} token
            </span>
          </div>

          <div className="lens__preview" aria-label="Highlighted input preview">
            {text.length > 0 ? highlighted : (
              <span className="lens__placeholder">
                Highlights appear here as you type.
              </span>
            )}
          </div>

          <div className="lens__output-wrap">
            <div className="lens__pane-head">
              <span className="mono">Redacted output</span>
            </div>
            <pre className="lens__output" aria-label="Redacted text">
              {redacted || "Nothing to redact yet."}
            </pre>
            <div className="lens__actions">
              <button
                type="button"
                className="btn btn--primary btn--small"
                onClick={copyRedacted}
                disabled={!redacted}
              >
                {copied ? (
                  <>
                    Copied
                    <Check size={15} strokeWidth={1.7} aria-hidden="true" />
                  </>
                ) : (
                  <>
                    Copy redacted text
                    <Copy size={15} strokeWidth={1.6} aria-hidden="true" />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="lens__summary mono" role="status" aria-live="polite">
        {findings.length === 0
          ? "No common sensitive patterns found. Always review text before sharing."
          : `${findings.length} potential ${findings.length === 1 ? "match" : "matches"} found. Patterns are heuristics, not a guarantee — review the result.`}
      </div>
    </div>
  );
}
