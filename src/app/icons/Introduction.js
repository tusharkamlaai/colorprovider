export const Introduction = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    role="img"
    aria-labelledby="t d"
  >
    <title id="t">Introduction Icon</title>
    <desc id="d">
      Rounded square with a diagonal gradient and a white letter i.
    </desc>

    <defs>
      <linearGradient id="intro-g" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#F97316" />
        <stop offset="50%" stopColor="#EC4899" />
        <stop offset="100%" stopColor="#8B5CF6" />
      </linearGradient>
    </defs>

    <rect x="2" y="2" width="20" height="20" rx="6" fill="url(#intro-g)" />

    <circle cx="12" cy="8" r="1.25" fill="#FFFFFF" />
    <rect x="11" y="10" width="2" height="7" rx="1" fill="#FFFFFF" />
  </svg>
);
