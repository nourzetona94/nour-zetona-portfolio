export function HeroSceneFallback() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-canvas"
    >
      {/* Subtle Cobalt Radial Mesh */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 45%, rgba(59, 130, 246, 0.22) 0%, rgba(59, 130, 246, 0.06) 36%, rgba(9, 9, 11, 0) 70%)",
        }}
      />

      {/* Precision Hairline Grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.05) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Lightweight Geometric Wireframe Fallback */}
      <svg
        viewBox="0 0 240 240"
        className="relative h-48 w-48 text-accent/70 sm:h-56 sm:w-56"
        fill="none"
      >
        <circle
          cx="120"
          cy="120"
          r="92"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <ellipse
          cx="120"
          cy="120"
          rx="86"
          ry="34"
          transform="rotate(-24 120 120)"
          stroke="rgba(59,130,246,0.38)"
          strokeWidth="1"
        />
        <polygon
          points="120,38 190,78 190,162 120,202 50,162 50,78"
          stroke="rgba(59,130,246,0.65)"
          strokeWidth="1.2"
          fill="rgba(17,17,20,0.6)"
        />
        <polygon
          points="120,38 164,120 120,202 76,120"
          stroke="rgba(59,130,246,0.4)"
          strokeWidth="1"
        />
        <line
          x1="50"
          y1="78"
          x2="190"
          y2="162"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="1"
        />
        <line
          x1="190"
          y1="78"
          x2="50"
          y2="162"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="1"
        />
        <circle cx="120" cy="38" r="2.5" fill="#3B82F6" />
        <circle cx="190" cy="78" r="2" fill="#FAFAFA" fillOpacity="0.6" />
        <circle cx="50" cy="162" r="2" fill="#FAFAFA" fillOpacity="0.6" />
        <circle cx="120" cy="202" r="2.5" fill="#3B82F6" />
      </svg>
    </div>
  );
}
