import { isoPath, wallTransform } from "@/lib/isometric";
import { accent, IllustrationFrame, solid } from "./illustration-frame";

const sprocketHoles = Array.from({ length: 14 }, (_, index) => index * 16 - 107);

/** Short-form video: a strip of film running through a phone. */
export function FilmToPhoneIllustration() {
  return (
    <IllustrationFrame>
      <g transform={wallTransform(-12)}>
        <rect x="-112" y="-32" width="224" height="64" />
        <path d="M-112-20h224M-112 20h224M-80-20v40M-40-20v40M40-20v40M80-20v40" />
        {sprocketHoles.map((x) => (
          <path key={x} d={`M${x}-29h6v5h-6zM${x} 24h6v5h-6z`} opacity="0.7" />
        ))}
      </g>
      <path
        className={solid}
        d={`${isoPath([[-36, 12, 72], [-36, 0, 72], [36, 0, 72], [36, 0, -72], [36, 12, -72]])}Z`}
      />
      <g transform={wallTransform(12)}>
        <rect x="-36" y="-72" width="72" height="144" className={solid} />
        <rect x="-30" y="-62" width="60" height="124" />
        <path d="M-8-67H8M-22 50h44" />
        <path d="M-10-18l24 14-24 14z" className={accent} />
        <circle cx="-4" cy="50" r="4" className={solid} />
      </g>
      <path d={isoPath([[36, 0, 72], [36, 12, 72]])} />
    </IllustrationFrame>
  );
}
