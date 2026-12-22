/** The "Chanzo" emblem (brand kit v2): double ring, rising sun (UDA yellow),
 *  terraced tea hills (UDA green) and the Nyangores river rising from the source.
 *  Fine-line only, no fill, so it sits on any background. This is the campaign's
 *  own mark — never a redraw of the UDA logo. */
export function Emblem({ size = 48, tone = "dark", className = "", title }: { size?: number; tone?: "dark" | "light"; className?: string; title?: string }) {
  const ring = tone === "light" ? "#FBF6EC" : "#0B4F2E";
  const hills = tone === "light" ? "#FBF6EC" : "#0B4F2E";
  return (
    <svg
      viewBox="0 0 120 120"
      width={size}
      height={size}
      className={`flex-none ${className}`}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      fill="none"
      strokeLinecap="round"
    >
      <circle cx="60" cy="60" r="57" stroke={ring} strokeWidth="2" />
      <circle cx="60" cy="60" r="52" stroke={ring} strokeWidth="0.9" />
      {/* sun rays */}
      <g stroke="#FFC20E" strokeWidth="2">
        <path d="M60 24v6" />
        <path d="M46 28l2.6 5" />
        <path d="M74 28l-2.6 5" />
        <path d="M35.5 37l4.4 3.4" />
        <path d="M84.5 37l-4.4 3.4" />
      </g>
      {/* rising sun */}
      <path d="M45 52a15 15 0 0 1 30 0" stroke="#FFC20E" strokeWidth="2.6" />
      {/* horizon */}
      <path d="M30 52.5h60" stroke="#0B7A3B" strokeWidth="1.6" />
      {/* terraced tea hills */}
      <g stroke={tone === "light" ? "#7CC59A" : "#0B7A3B"} strokeWidth="2.4">
        <path d="M30 63c10-5 20-5 30 0s20 5 30 0" />
        <path d="M27 73c11-5.5 22-5.5 33 0s22 5.5 33 0" />
        <path d="M30 83c10-5 20-5 30 0s20 5 30 0" />
      </g>
      <path d="M36 92c8-3 16-3 24 0" stroke={hills} strokeWidth="1.2" opacity="0.5" />
      {/* the river from the source */}
      <path d="M60 52c-3 6 3 9 0 15s3 9 0 15-3 9 1 15" stroke="#3FA9D6" strokeWidth="2.4" />
    </svg>
  );
}
