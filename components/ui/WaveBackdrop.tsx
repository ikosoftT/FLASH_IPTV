/** Ambient, slow-drifting sine waves behind the hero. Pure CSS, reduced-motion safe. */
export function WaveBackdrop() {
  return (
    <div className="hero-wave-backdrop" aria-hidden="true">
      <svg viewBox="0 0 1440 420" preserveAspectRatio="none" fill="none">
        <defs>
          <linearGradient id="wave-glow" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.14" />
            <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          className="hero-wave hero-wave-1"
          d="M-120 190 C 120 110, 300 270, 540 190 S 960 110, 1200 190 S 1560 270, 1560 190"
          stroke="url(#wave-glow)"
          strokeWidth="1.25"
        />
        <path
          className="hero-wave hero-wave-2"
          d="M-120 250 C 160 180, 340 330, 600 250 S 1000 180, 1240 250 S 1560 320, 1560 250"
          stroke="url(#wave-glow)"
          strokeWidth="1"
        />
        <path
          className="hero-wave hero-wave-3"
          d="M-120 310 C 200 240, 380 380, 660 310 S 1060 240, 1280 310 S 1560 370, 1560 310"
          stroke="url(#wave-glow)"
          strokeWidth="0.8"
        />
      </svg>
    </div>
  );
}
