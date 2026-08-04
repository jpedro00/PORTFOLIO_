/** The single classical ornament: one meander module, reduced to a 1px line. */
export function Meander() {
  return (
    <div className="meander" aria-hidden="true">
      <svg viewBox="0 0 26 13" fill="none" strokeWidth="1.4">
        <path d="M0 12h6V4h8v4h-4v4h16" />
      </svg>
    </div>
  );
}
