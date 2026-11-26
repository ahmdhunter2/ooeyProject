import { useId } from "react";

/** Scalloped "bitten cookie" shape taken from the Ooey colour-palette swatches. */
function scallopPath(cx: number, cy: number, r: number, bumps = 13, amp = 0.045) {
  const steps = 260;
  let d = "";
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * Math.PI * 2;
    const rr = r * (1 + amp * Math.cos(bumps * t) + 0.012 * Math.sin(3 * t + 1));
    const x = cx + rr * Math.cos(t);
    const y = cy + rr * Math.sin(t);
    d += `${i === 0 ? "M" : "L"}${x.toFixed(2)} ${y.toFixed(2)}`;
  }
  return d + "Z";
}

const SHAPE = scallopPath(50, 56, 42);

type Props = {
  color: string;
  className?: string;
  crumbs?: boolean;
  children?: React.ReactNode;
};

export default function CookieBlob({ color, className, crumbs = true, children }: Props) {
  const id = useId().replace(/:/g, "");
  return (
    <span className={`cookie-blob ${className ?? ""}`}>
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <defs>
          <mask id={`bite-${id}`}>
            <rect width="100" height="100" fill="#fff" />
            <circle cx="44" cy="12" r="13" fill="#000" />
            <circle cx="58" cy="15" r="7" fill="#000" />
          </mask>
        </defs>
        <path d={SHAPE} fill={color} mask={`url(#bite-${id})`} />
        {crumbs && (
          <>
            <circle cx="40" cy="8" r="6.5" fill={color} />
            <circle cx="55" cy="5" r="3" fill={color} />
            <circle cx="52" cy="15" r="3.4" fill={color} />
          </>
        )}
      </svg>
      {children && <span className="cookie-blob__content">{children}</span>}
    </span>
  );
}
