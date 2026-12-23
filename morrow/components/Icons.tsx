import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function base({ size = 20, ...rest }: IconProps) {
  return {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    focusable: false,
    ...rest,
  };
}

export function ArrowRight({ size, ...rest }: IconProps) {
  return (
    <svg {...base({ size, ...rest })}>
      <path d="M4 12h15" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

export function ArrowLeft({ size, ...rest }: IconProps) {
  return (
    <svg {...base({ size, ...rest })}>
      <path d="M20 12H5" />
      <path d="m11 6-6 6 6 6" />
    </svg>
  );
}

export function ArrowUpRight({ size, ...rest }: IconProps) {
  return (
    <svg {...base({ size, ...rest })}>
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

export function ArrowDown({ size, ...rest }: IconProps) {
  return (
    <svg {...base({ size, ...rest })}>
      <path d="M12 4v15" />
      <path d="m6 13 6 6 6-6" />
    </svg>
  );
}

export function SearchIcon({ size, ...rest }: IconProps) {
  return (
    <svg {...base({ size, ...rest })}>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4.5 4.5" />
    </svg>
  );
}

export function CloseIcon({ size, ...rest }: IconProps) {
  return (
    <svg {...base({ size, ...rest })}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

export function PlusIcon({ size, ...rest }: IconProps) {
  return (
    <svg {...base({ size, ...rest })}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

export function CheckIcon({ size, ...rest }: IconProps) {
  return (
    <svg {...base({ size, ...rest })}>
      <path d="m5 12.5 4.5 4.5L19 7" />
    </svg>
  );
}

export function InstagramIcon({ size = 20, ...rest }: IconProps) {
  return (
    <svg {...base({ size, strokeWidth: 1.6, ...rest })}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
      <circle cx="12" cy="12" r="3.8" />
      <circle cx="17.2" cy="6.9" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function LinkedInIcon({ size = 20, ...rest }: IconProps) {
  return (
    <svg {...base({ size, strokeWidth: 1.6, ...rest })}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
      <path d="M8 10.5V16" />
      <circle cx="8" cy="7.8" r="0.9" fill="currentColor" stroke="none" />
      <path d="M11.6 16v-3.2a2.3 2.3 0 0 1 4.6 0V16" />
      <path d="M11.6 10.5V16" />
    </svg>
  );
}

export function ArrowUp({ size, ...rest }: IconProps) {
  return (
    <svg {...base({ size, ...rest })}>
      <path d="M12 20V5" />
      <path d="m6 11 6-6 6 6" />
    </svg>
  );
}

export function MapPinIcon({ size, ...rest }: IconProps) {
  return (
    <svg {...base({ size, ...rest })}>
      <path d="M12 21s6.5-5.6 6.5-11a6.5 6.5 0 1 0-13 0C5.5 15.4 12 21 12 21Z" />
      <circle cx="12" cy="10" r="2.3" />
    </svg>
  );
}
