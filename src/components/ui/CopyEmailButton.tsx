"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { ActionButton } from "@/components/ui/ButtonLink";

type CopyEmailButtonProps = {
  email: string;
  className?: string;
};

export function CopyEmailButton({ email, className }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = window.setTimeout(() => {
        setCopied(false);
      }, 2200);
    } catch {
      // Fallback: open mail client if clipboard access is blocked
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <ActionButton
      variant="secondary"
      size="sm"
      onClick={handleCopy}
      aria-label={copied ? "Email address copied" : `Copy email address ${email}`}
      className={className}
    >
      {copied ? (
        <>
          <Check className="h-4 w-4 text-accent" aria-hidden="true" />
          <span>Copied</span>
        </>
      ) : (
        <>
          <Copy className="h-4 w-4" aria-hidden="true" />
          <span>Copy Email</span>
        </>
      )}
      <span className="sr-only" aria-live="polite">
        {copied ? `${email} copied to clipboard` : ""}
      </span>
    </ActionButton>
  );
}
