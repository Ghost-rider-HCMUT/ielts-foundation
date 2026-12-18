export function BrandLogo({ className = 'h-8 w-8' }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="brandBg" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1e3a5f" />
          <stop offset="100%" stopColor="#0f766e" />
        </linearGradient>
        <linearGradient id="brandPage" x1="16" y1="16" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#e0f2fe" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill="url(#brandBg)" />
      <path
        d="M14 22.5C14 20.567 15.567 19 17.5 19H24.5C28.09 19 31 21.91 31 25.5V46C31 44.343 29.657 43 28 43H17.5C15.567 43 14 41.433 14 39.5V22.5Z"
        fill="url(#brandPage)"
        fillOpacity="0.96"
      />
      <path
        d="M50 22.5C50 20.567 48.433 19 46.5 19H39.5C35.91 19 33 21.91 33 25.5V46C33 44.343 34.343 43 36 43H46.5C48.433 43 50 41.433 50 39.5V22.5Z"
        fill="url(#brandPage)"
        fillOpacity="0.78"
      />
      <path d="M39 19H44V31L41.5 28.8L39 31V19Z" fill="#f59e0b" />
      <rect x="18" y="25" width="9" height="2.2" rx="1.1" fill="#1e3a5f" fillOpacity="0.55" />
      <rect x="18" y="30" width="9" height="2.2" rx="1.1" fill="#1e3a5f" fillOpacity="0.4" />
      <rect x="18" y="35" width="6.5" height="2.2" rx="1.1" fill="#1e3a5f" fillOpacity="0.4" />
    </svg>
  );
}
