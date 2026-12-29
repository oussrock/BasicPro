/** Basic.Pro-Net mark: a drop of water with a sparkle, in the brand navy and gold. */
export function Logo({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <rect width="40" height="40" rx="11" fill="#0d1b4b" />
      <path d="M19 8.5c-4.6 6-7.5 10.3-7.5 14.3a7.5 7.5 0 0 0 15 0c0-4-2.9-8.3-7.5-14.3Z" fill="#fff" />
      <path d="M15.6 23.4a3.6 3.6 0 0 0 3.4 3.6" fill="none" stroke="#0d1b4b" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M29.5 7.5l1 2.6 2.6 1-2.6 1-1 2.6-1-2.6-2.6-1 2.6-1z" fill="#c9a84c" />
    </svg>
  );
}
