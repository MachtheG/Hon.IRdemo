/** Corner details: four fine L-brackets in the corners of a positioned parent.
 *  The parent needs `relative`. */
export function Corners({ size = 16, inset = 8, color = "#FFC20E", weight = 2 }: { size?: number; inset?: number; color?: string; weight?: number }) {
  const base = { position: "absolute" as const, width: size, height: size, borderColor: color, borderStyle: "solid" as const, pointerEvents: "none" as const, zIndex: 3 };
  const w = weight;
  return (
    <span aria-hidden>
      <span style={{ ...base, top: inset, left: inset, borderWidth: `${w}px 0 0 ${w}px` }} />
      <span style={{ ...base, top: inset, right: inset, borderWidth: `${w}px ${w}px 0 0` }} />
      <span style={{ ...base, bottom: inset, left: inset, borderWidth: `0 0 ${w}px ${w}px` }} />
      <span style={{ ...base, bottom: inset, right: inset, borderWidth: `0 ${w}px ${w}px 0` }} />
    </span>
  );
}
