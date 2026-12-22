/** The ASU.TECH mark: an open "A" standing on its dot. Same drawing as public/favicon.svg. */
export function Logo({ size = 34 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="15" fill="#122a5e" />
      <path d="M13 49 29 15h4l16 34" fill="none" stroke="#f3f7ff" strokeWidth="7" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx="31" cy="43" r="5.5" fill="#2f7bff" />
    </svg>
  );
}
