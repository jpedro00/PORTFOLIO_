/** JP monogram — J and P sharing one stem, inscribed like a coin. */
export function Seal({ size = 34 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="seal">
      <circle cx="32" cy="32" r="28.5" fill="none" stroke="currentColor" strokeWidth="2.5" />
      <path
        d="M32 17v30M32 17h7.5a8.5 8.5 0 0 1 0 17H32M32 47a9 9 0 0 1-15.5-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}
