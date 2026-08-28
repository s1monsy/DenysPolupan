"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, Mail } from "lucide-react";

interface ContactEmailActionProps {
  email: string;
  label: string;
  copyLabel: string;
  copiedLabel: string;
}

const COPY_FEEDBACK_DURATION = 3000;

export function ContactEmailAction({
  email,
  label,
  copyLabel,
  copiedLabel,
}: ContactEmailActionProps) {
  const [isCopied, setIsCopied] = useState(false);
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
      setIsCopied(true);

      if (resetTimerRef.current) {
        clearTimeout(resetTimerRef.current);
      }

      resetTimerRef.current = setTimeout(() => {
        setIsCopied(false);
      }, COPY_FEEDBACK_DURATION);
    } catch {
      setIsCopied(false);
    }
  }

  return (
    <div className="flex min-h-14 w-full overflow-hidden rounded-sm border border-border transition-colors duration-base hover:border-accent focus-within:border-accent sm:w-[300px]">
      <a
        href={`mailto:${email}`}
        className="group/email flex min-w-0 flex-1 items-center gap-3 px-3 py-2 text-left"
      >
        <Mail size={18} className="shrink-0" />
        <span className="min-w-0">
          <span className="block text-[14px] font-medium leading-5 transition-colors group-hover/email:text-accent">
            {label}
          </span>
          <span
            className={`block truncate text-[12px] leading-5 ${
              isCopied ? "text-accent" : "text-fg-muted"
            }`}
            aria-live="polite"
          >
            {isCopied ? copiedLabel : email}
          </span>
        </span>
      </a>

      <button
        type="button"
        onClick={handleCopy}
        aria-label={isCopied ? copiedLabel : copyLabel}
        title={isCopied ? copiedLabel : copyLabel}
        className="m-2 flex size-10 shrink-0 items-center justify-center rounded-sm border border-border transition-colors duration-base hover:border-accent hover:text-accent focus-visible:border-accent focus-visible:text-accent focus-visible:outline-none"
      >
        {isCopied ? <Check size={18} className="text-accent" /> : <Copy size={18} />}
      </button>
    </div>
  );
}
