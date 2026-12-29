import type { SVGProps } from "react";

export default function CityWaves({
  className = "w-full h-auto",
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 418 124"
      preserveAspectRatio="xMidYMax meet"
      className={className}
      aria-hidden="true"
    >
      {/* back buildings */}
      <path
        fill="#C5E5CE"
        d="M140 124V80h14V70h16v34h14V86h24V75h14v25h12V88h14v12h24V76h14v22h30V86h18v38Z"
      />

      {/* front buildings */}
      <path
        fill="#91C9A3"
        d="M154 124V58h19v40h16V50h17v48h6v-18h15V59h13v24h10V54l8-8h1V28h2v11h2v7l8 8v46h9V61h13v36h20V60l6-6V46h2v8l8 6v40h7V72h17v28h14V88h14v36Z"
      />

      {/* left waves */}
      <path
        fill="#B5DEC0"
        opacity=".75"
        d="M0 11C45 8 90 25 130 62C165 95 190 115 225 124H0Z"
      />
      <path
        fill="#70B889"
        d="M0 48C35 38 80 45 125 70C165 93 185 112 210 124H0Z"
      />

      {/* right waves */}
      <path
        fill="#B5DEC0"
        opacity=".8"
        d="M285 124C330 112 370 82 418 85V124Z"
      />
      <path fill="#70B889" d="M335 124C365 118 385 100 418 98V124Z" />
    </svg>
  );
}
