export const BackgroundGradient = (
  <svg
    width="20"
    height="20"
    viewBox="0 0 128 128"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-labelledby="t d"
  >
    <title id="t">Gradient Icon</title>
    <desc id="d">
      Rounded square with a diagonal gradient and a white star.
    </desc>

    <defs>
      <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#7C3AED" />
        <stop offset="50%" stopColor="#4F46E5" />
        <stop offset="100%" stopColor="#06B6D4" />
      </linearGradient>
    </defs>

    <rect x="8" y="8" width="112" height="112" rx="24" fill="url(#g)" />

    <polygon
      points="64,36 71.4,53.6 90,53.6 75,64.8 80.9,83 64,72 47.1,83 53,64.8 38,53.6 56.6,53.6"
      fill="#FFFFFF"
    />
  </svg>
);
