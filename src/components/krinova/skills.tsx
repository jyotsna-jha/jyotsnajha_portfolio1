import type { CSSProperties } from "react";
import { skills } from "@/content/profile";
import { SkillIcon } from "./skill-icon";

const heading = "The tools and technologies I build with";

/** Working habits rather than tools: named in the closing line instead of getting a tile. */
const practices: readonly string[] = ["REST APIs", "Image and video", "Clean architecture", "Testing"];

const tools = skills.flatMap(({ items }) => items.filter((name) => !practices.includes(name)));

/** Loose rows around the heading, in percent of the stage: [top, left positions]. */
type Row = readonly [y: number, xs: readonly number[]];
const wideRows: readonly Row[] = [
  [11, [7, 21, 35, 50, 65, 79, 93]],
  [28, [13, 26, 41, 56, 70, 83, 95]],
  [50, [5, 13.5, 86.5, 95]],
  [71, [10, 25, 42, 59, 74, 88]],
  [88, [5, 19, 34, 50, 66, 81, 94.5]],
];
const narrowRows: readonly Row[] = [
  [7, [10, 28, 46, 66, 88]],
  [18.5, [13, 33, 52, 71, 88]],
  [30, [11, 30, 50, 70, 89]],
  [67, [12, 31, 50, 70, 88]],
  [79, [11, 30, 51, 71, 89]],
  [91, [9, 25, 41, 58, 75, 91]],
];

/** Small vertical offsets, so the rows do not read as rows. */
const place = (rows: readonly Row[], spread: number) =>
  rows.flatMap(([y, xs]) => xs.map((x, index) => ({ x: `${x}%`, y: `${y + [0, -1, 0.6, -0.7, 1][index % 5] * spread}%` })));
const wide = place(wideRows, 2.6);
const narrow = place(narrowRows, 1);

/** Scroll-driven scene, see `skills-*` in globals.css. Without support, everything simply shows at once. */
export function Skills() {
  return (
    <section aria-labelledby="skills-title" className="skills-scene relative border-b-[2.5px]">
      {/* The menu link lands where the tiles are already out. */}
      <span id="skills" aria-hidden className="skills-anchor absolute" />
      <div className="skills-stage relative grid h-svh min-h-[38rem] place-items-center overflow-clip bg-[radial-gradient(rgb(0_0_0/0.13)_1px,transparent_1.5px)] bg-size-[1.4rem_1.4rem]">
        <div className="relative px-6 text-center">
          <div className="skills-intro">
            <h2 id="skills-title" className="mx-auto max-w-[19rem] text-[2rem] leading-[1.2] lg:max-w-none lg:text-[3.4rem]">
              {heading.split(" ").map((word, index) => (
                <span key={word}>
                  <span style={{ "--i": index } as CSSProperties} className="skills-word inline-block">
                    {word}
                  </span>{" "}
                </span>
              ))}
            </h2>
            <p className="mx-auto mt-3 max-w-[20rem] text-sm text-balance leading-[1.45] lg:max-w-[34rem] lg:text-[1.15rem]">
              From the first screen to a trained model running on live video.
            </p>
          </div>
          <p className="skills-outro w-full font-display leading-[1.3] font-medium">
            and REST APIs, testing
            <br />
            and clean architecture
          </p>
        </div>

        <ul aria-label="Tools and technologies" className="absolute inset-0">
          {tools.map((name, index) => (
            <li
              key={name}
              style={
                {
                  "--x": wide[index].x,
                  "--y": wide[index].y,
                  "--nx": narrow[index].x,
                  "--ny": narrow[index].y,
                  "--i": index,
                  "--order": (index * 12) % tools.length,
                  "--tilt": `${[-7, 5, -4, 7, -6, 4, 6][index % 7]}deg`,
                } as CSSProperties
              }
              className="absolute top-(--ny) left-(--nx) -translate-1/2 lg:top-(--y) lg:left-(--x)"
            >
              <div className="skills-tile">
                <div className="skill-float flex flex-col items-center gap-1 lg:gap-1.5">
                  <span data-note={index} className="hard-shadow grid size-11 place-items-center rounded-lg border-2 bg-white transition-[rotate,scale] duration-200 ease-out hover:scale-115 hover:rotate-(--tilt) lg:size-[4.2rem] lg:rounded-xl">
                    <SkillIcon name={name} />
                  </span>
                  <span className="bg-cream px-1 text-[0.65rem] leading-[1.3] font-bold whitespace-nowrap lg:mt-0.5 lg:text-[0.85rem]">{name}</span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
