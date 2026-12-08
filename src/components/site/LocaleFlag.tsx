import type { ComponentType } from "react";

import type { Locale } from "@/lib/i18n/locales";

type FlagProps = { className?: string };

const base = "inline-block shrink-0 overflow-hidden rounded-[2px] ring-1 ring-border/60";

function BrFlag({ className }: FlagProps) {
  return (
    <svg
      className={`${base} ${className ?? ""}`}
      width={20}
      height={14}
      viewBox="0 0 20 14"
      aria-hidden
    >
      <rect width="20" height="14" fill="#009b3a" />
      <path fill="#fedf00" d="M10 1.2 18.8 7 10 12.8 1.2 7Z" />
      <circle cx="10" cy="7" r="3.3" fill="#002776" />
      <path
        fill="#fff"
        d="M10 5.1c.8 0 1.5.6 1.5 1.4s-.7 1.4-1.5 1.4-1.5-.6-1.5-1.4.7-1.4 1.5-1.4Z"
      />
    </svg>
  );
}

function EnFlag({ className }: FlagProps) {
  return (
    <svg
      className={`${base} ${className ?? ""}`}
      width={20}
      height={14}
      viewBox="0 0 20 14"
      aria-hidden
    >
      <rect width="20" height="14" fill="#b22234" />
      <path fill="#fff" d="M0 2h20v2H0zm0 4h20v2H0zm0 4h20v2H0z" />
      <rect width="9" height="8" fill="#3c3b6e" />
      <g fill="#fff">
        <circle cx="1.5" cy="1.5" r="0.55" />
        <circle cx="4.5" cy="1.5" r="0.55" />
        <circle cx="7.5" cy="1.5" r="0.55" />
        <circle cx="3" cy="3" r="0.55" />
        <circle cx="6" cy="3" r="0.55" />
        <circle cx="1.5" cy="4.5" r="0.55" />
        <circle cx="4.5" cy="4.5" r="0.55" />
        <circle cx="7.5" cy="4.5" r="0.55" />
        <circle cx="3" cy="6" r="0.55" />
        <circle cx="6" cy="6" r="0.55" />
      </g>
    </svg>
  );
}

function EsFlag({ className }: FlagProps) {
  return (
    <svg
      className={`${base} ${className ?? ""}`}
      width={20}
      height={14}
      viewBox="0 0 20 14"
      aria-hidden
    >
      <rect width="20" height="14" fill="#c60b1e" />
      <rect y="3.5" width="20" height="7" fill="#ffc400" />
    </svg>
  );
}

function FrFlag({ className }: FlagProps) {
  return (
    <svg
      className={`${base} ${className ?? ""}`}
      width={20}
      height={14}
      viewBox="0 0 20 14"
      aria-hidden
    >
      <rect width="6.67" height="14" fill="#002395" />
      <rect x="6.67" width="6.66" height="14" fill="#fff" />
      <rect x="13.33" width="6.67" height="14" fill="#ed2939" />
    </svg>
  );
}

function DeFlag({ className }: FlagProps) {
  return (
    <svg
      className={`${base} ${className ?? ""}`}
      width={20}
      height={14}
      viewBox="0 0 20 14"
      aria-hidden
    >
      <rect width="20" height="4.67" fill="#000" />
      <rect y="4.67" width="20" height="4.66" fill="#dd0000" />
      <rect y="9.33" width="20" height="4.67" fill="#ffce00" />
    </svg>
  );
}

function ItFlag({ className }: FlagProps) {
  return (
    <svg
      className={`${base} ${className ?? ""}`}
      width={20}
      height={14}
      viewBox="0 0 20 14"
      aria-hidden
    >
      <rect width="6.67" height="14" fill="#009246" />
      <rect x="6.67" width="6.66" height="14" fill="#fff" />
      <rect x="13.33" width="6.67" height="14" fill="#ce2b37" />
    </svg>
  );
}

const flags: Record<Locale, ComponentType<FlagProps>> = {
  pt: BrFlag,
  en: EnFlag,
  es: EsFlag,
  fr: FrFlag,
  de: DeFlag,
  it: ItFlag,
};

export function LocaleFlag({ locale, className }: { locale: Locale; className?: string }) {
  const Flag = flags[locale];
  return <Flag className={className} />;
}