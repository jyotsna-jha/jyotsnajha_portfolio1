import type { CSSProperties } from "react";
import portrait from "@/assets/jyotsna-jha-software-engineer.webp";
import opencv from "@/assets/tech/opencv.svg";
import python from "@/assets/tech/python.svg";
import react from "@/assets/tech/react.svg";
import { TypedLabel } from "./typed";

const shield =
  "M783 266H1008Q1024 266 1024 282V424Q1024 432 1017 436L904 500Q896 505 888 500L774 436Q767 432 767 424V282Q767 266 783 266Z";

export function HeroArtwork() {
  return (
    <svg
      fill="var(--color-ink)"
      viewBox="722 174 410 342"
      role="img"
      aria-label="Portrait surrounded by stickers: a code bubble, the Python, React and OpenCV logos, and a Full-stack developer tag"
      className="w-full overflow-visible"
    >
      <clipPath id="hero-clip">
        <path d="M722 100H1132V268H1024V424Q1024 432 1017 436L904 499Q896 504 888 499L774 436Q767 432 767 424V268H722Z" />
      </clipPath>
      <g className="hero-portrait">
        <path d={shield} transform="translate(3 4)" />
        <path d={shield} fill="var(--color-primary)" stroke="var(--color-ink)" strokeWidth={2.4} />
        <image
          href={portrait.src}
          x={728}
          y={178}
          width={344}
          height={326.4}
          clipPath="url(#hero-clip)"
          style={{ filter: "grayscale(1)" }}
        />
        <path d={shield} fill="none" stroke="var(--color-ink)" strokeWidth={2.4} clipPath="url(#hero-lower)" />
        <clipPath id="hero-lower">
          <path d="M722 380H1132V516H722Z" />
        </clipPath>
      </g>

      <g className="hero-sticker" style={{ "--d": 0 } as CSSProperties}>
        <g strokeLinejoin="round">
          <path d="M727 187H810V254H775L769 262L761 254H727Z" />
          <path
            d="M724 183H807V250H775L768 259L760 250H724Z"
            fill="var(--color-highlight)"
            stroke="var(--color-ink)"
            strokeWidth={1.6}
          />
          <path
            d="M749 206L738 217L749 228M783 206L794 217L783 228M771 201L761 233"
            fill="none"
            stroke="var(--color-ink)"
            strokeWidth={3.4}
          />
        </g>
      </g>

      <g className="hero-sticker" style={{ "--d": 1 } as CSSProperties}>
        <path d="M1009 217A46 46 0 1 1 1071 319L1064 304A30 30 0 1 0 1022 234Z" transform="translate(5 6)" />
        <path d="M1009 217A46 46 0 1 1 1071 319L1064 304A30 30 0 1 0 1022 234Z" fill="var(--color-highlight)" />
      </g>

      <g className="hero-sticker" style={{ "--d": 2 } as CSSProperties}>
        <path
          d="M991 288L1007 294L1000 298L997 305Z"
          fill="#fff"
          stroke="var(--color-ink)"
          strokeWidth={1.4}
          strokeLinejoin="round"
        />
        <rect x={1003} y={301} width={125} height={19} rx={6} fill="#fff" stroke="var(--color-ink)" strokeWidth={1.6} />
        <TypedLabel order={3} x={1065.5} y={314}>
          Full-stack developer
        </TypedLabel>
      </g>

      <g className="hero-sticker" style={{ "--d": 3 } as CSSProperties}>
        <circle cx={770.5} cy={417.5} r={30} />
        <circle cx={767.5} cy={413.5} r={29.5} fill="#fff" stroke="var(--color-ink)" strokeWidth={1.8} />
        <image href={python.src} x={749} y={395} width={37} height={37} />
      </g>

      <g className="hero-sticker" style={{ "--d": 4 } as CSSProperties}>
        <circle cx={1046} cy={390} r={27} />
        <circle cx={1043} cy={386} r={26.5} fill="#fff" stroke="var(--color-ink)" strokeWidth={1.8} />
        <image href={react.src} x={1024.5} y={367.5} width={37} height={37} />
      </g>

      <g className="hero-sticker" style={{ "--d": 5 } as CSSProperties}>
        <g transform="rotate(10 966 471)">
          <rect x={943} y={449} width={54} height={54} rx={9} />
          <rect
            x={939}
            y={444}
            width={54}
            height={54}
            rx={9}
            fill="var(--color-highlight)"
            stroke="var(--color-ink)"
            strokeWidth={1.8}
          />
          <image href={opencv.src} x={947} y={452} width={38} height={38} />
        </g>
      </g>
    </svg>
  );
}
