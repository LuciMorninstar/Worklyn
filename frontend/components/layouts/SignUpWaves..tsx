import type { SVGProps } from "react";

export default function SignUpWaves({
  className = "w-full h-auto",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 421 166"
      preserveAspectRatio="xMinYMin meet"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="tw" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#C8E6D0" />
          <stop offset="1" stopColor="#E2F3E7" />
        </linearGradient>
      </defs>

      <path
        fill="url(#tw)"
        opacity=".6"
        d="M0 0H250C215 8 190 30 150 45C100 65 55 60 30 100C15 122 6 145 0 160Z"
      />

      <path
        fill="url(#tw)"
        opacity=".8"
        d="M0 0H170C150 30 105 30 70 45C30 62 10 90 0 120Z"
      />
    </svg>
  );
}
