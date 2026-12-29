export default function SidebarWaves() {
  return (
    <svg
      viewBox="0 0 240 160"
      preserveAspectRatio="none"
      className="pointer-events-none absolute bottom-0 left-0 h-35 w-59 -z-10"
      aria-hidden="true"
    >
      {/* light back wave */}
      <path
        d="M0 10 C 40 25, 70 15, 110 55 S 190 130, 230 160 L 0 160 Z"
        fill="#16834b"
        opacity="0.22"
      />
      {/* middle wave */}
      <path
        d="M0 85 C 60 70, 90 115, 140 90 S 210 100, 240 160 L 0 160 Z"
        fill="#16834b"
        opacity="0.3"
      />
      {/* dark front wave */}
      <path d="M0 55 C 70 65, 90 130, 145 160 L 0 160 Z" fill="#14573a" />
    </svg>
  );
}
