
import {
  Check,
  Copy,
  HandHeart,
  Search3,
} from "reicon-react";

export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-grid size-10 shrink-0 place-items-center rounded-full bg-copy font-editorial text-[17px] font-bold tracking-[-0.08em] text-page ${className}`}
    >
      AG
    </span>
  );
}

export function CuriosityIcon({ className = "" }: { className?: string }) {
  return (
    <Search3
      size={22}
      weight="Outline"
      className={className}
      aria-hidden="true"
    />
  );
}

export function CareIcon({ className = "" }: { className?: string }) {
  return (
    <HandHeart
      size={22}
      weight="Outline"
      className={className}
      aria-hidden="true"
    />
  );
}

export function CopyIcon({ size = 18 }: { size?: number }) {
  return (
    <Copy
      size={size}
      weight="Outline"
      aria-hidden="true"
    />
  );
}

export function CheckIcon({ size = 14 }: { size?: number }) {
  return (
    <Check
      size={size}
      weight="Outline"
      aria-hidden="true"
    />
  );
}

export function ArrowUpRight({ size = 18 }: { size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
    >
      <path
        d="M7 17 17 7M7 7h10v10"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ArrowRight({ size = 18 }: { size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
    >
      <path
        d="M4.5 12h14m-6-6 6 6-6 6"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function DownloadIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
    >
      <path
        d="M12 3.75v11.5m0 0 4.25-4.25M12 15.25l-4.25-4.25M4.5 19.25h15"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PlayIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
    >
      <path
        d="M8.2 5.8c0-.8.87-1.3 1.56-.9l9.2 5.3a1.04 1.04 0 0 1 0 1.8l-9.2 5.3c-.69.4-1.56-.1-1.56-.9V5.8Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function MenuIcon({ open = false }: { open?: boolean }) {
  return open ? (
    <svg
      aria-hidden="true"
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="none"
    >
      <path
        d="m6 6 12 12M18 6 6 18"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  ) : (
    <svg
      aria-hidden="true"
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="none"
    >
      <path
        d="M4 7h16M4 12h16M4 17h16"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function PlayCircleIcon({ size = 21 }: { size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
    >
      <circle
        cx="12"
        cy="12"
        r="9.1"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M10 8.7c0-.55.6-.9 1.08-.62l5.02 2.9a.72.72 0 0 1 0 1.24l-5.02 2.9c-.48.28-1.08-.07-1.08-.62V8.7Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function MailIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
    >
      <rect
        x="3.5"
        y="5.5"
        width="17"
        height="13"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="m4.5 7 7.5 5.6L19.5 7"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HeartIcon({ size = 17 }: { size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
    >
      <path
        d="M20.8 8.7c0 5.2-8.8 11-8.8 11s-8.8-5.8-8.8-11a4.6 4.6 0 0 1 8.8-1.7 4.6 4.6 0 0 1 8.8 1.7Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
