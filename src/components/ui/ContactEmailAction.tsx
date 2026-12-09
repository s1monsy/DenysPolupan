"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ContactEmailActionProps {
  email: string;
  copyLabel: string;
  copiedLabel: string;
  errorLabel: string;
}

const COPY_FEEDBACK_DURATION = 3000;

export function ContactEmailAction({
  email,
  copyLabel,
  copiedLabel,
  errorLabel,
}: ContactEmailActionProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");
  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) {
        clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");

      if (resetTimerRef.current) {
        clearTimeout(resetTimerRef.current);
      }

      resetTimerRef.current = setTimeout(() => {
        setStatus("idle");
      }, COPY_FEEDBACK_DURATION);
    } catch {
      if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
      setStatus("error");
    }
  }

  const copied = status === "copied";
  const feedbackClass = copied ? "site-footer-copy-feedback" : status === "error" ? "site-footer-copy-error" : "sr-only";

  return (
    <div className="site-footer-email">
      <div className="site-footer-email-row">
        <a href={`mailto:${email}`}>{email}</a>
        <Button variant="studio" size="icon" onClick={handleCopy} aria-label={copyLabel}
          title={copied ? undefined : copyLabel}
          className="site-footer-copy" data-copied={copied}>
          {copied ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
        </Button>
      </div>
      <p role="status" className={feedbackClass}>
        {copied ? copiedLabel : status === "error" ? errorLabel : ""}
      </p>
    </div>
  );
}
