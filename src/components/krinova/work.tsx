import type { CSSProperties, ReactNode } from "react";
import anandPhone from "@/assets/projects/shot-anand-phone.webp";
import annotatorDesktop from "@/assets/projects/shot-annotator-desktop.webp";
import curryDesktop from "@/assets/projects/shot-curry-desktop.webp";
import curryPhone from "@/assets/projects/shot-curry-phone.webp";
import laymanDesktop from "@/assets/projects/shot-layman-desktop.webp";
import laymanPhone from "@/assets/projects/shot-layman-phone.webp";
import vegarDesktop from "@/assets/projects/shot-vegar-desktop.webp";
import vegarPhone from "@/assets/projects/shot-vegar-phone.webp";
import { projects as details } from "@/content/profile";
import { BrowserShot, TypingShot } from "./project-shot";
import { ButtonLink, type Fill } from "./ui";

type Project = {
  tags: readonly (readonly [label: string, fill: string])[];
  title: string;
  text: readonly string[];
  /** Left out when the site has no public address. */
  href?: string;
  /** Button text, when the link is not a website. */
  action?: string;
  fill: Fill;
  shot: ReactNode;
};

const projects: readonly Project[] = [
  {
    tags: [["Company Website", "bg-iris"], ["React", "bg-extra"], ["Node.js", "bg-leaf"]],
    title: details.layman.name,
    text: [details.layman.description, details.layman.contribution],
    href: details.layman.link.href,
    fill: "primary",
    shot: (
      <BrowserShot
        address="thelayman.ai"
        desktop={{ image: laymanDesktop, alt: "The Layman AI home page on a computer, headed AI For Everyone" }}
        phone={{ image: laymanPhone, alt: "The same home page on a phone" }}
      />
    ),
  },
  {
    tags: [["Restaurant", "bg-highlight"], ["TypeScript", "bg-iris"], ["PostgreSQL", "bg-extra"]],
    title: details.curry.name,
    text: [details.curry.description, details.curry.contribution],
    href: details.curry.link.href,
    fill: "highlight",
    shot: (
      <BrowserShot
        address="currybarandgrill.com"
        desktop={{ image: curryDesktop, alt: "Curry Bar and Grill home page on a computer, with a platter of Indian dishes" }}
        phone={{ image: curryPhone, alt: "The same home page on a phone" }}
      />
    ),
  },
  {
    tags: [["Fine Dining", "bg-highlight"], ["Augmented Reality", "bg-primary"]],
    title: "VegAR",
    text: [
      "A vegetarian fine-dining website where guests can see a dish in augmented reality before they order it, then browse the menu and book a table.",
    ],
    fill: "primary",
    shot: (
      <BrowserShot
        desktop={{ image: vegarDesktop, alt: "VegAR home page on a computer, headed Gastronomy Reimagined" }}
        phone={{ image: vegarPhone, alt: "VegAR featured dishes on a phone" }}
      />
    ),
  },
  {
    tags: [["Education", "bg-iris"], ["Website", "bg-leaf"]],
    title: "Anand Typing",
    text: ["A typing practice website with lessons and tests that help people build speed, whether they are beginners or improving."],
    href: "https://anandtyping.com/",
    fill: "extra",
    shot: <TypingShot image={anandPhone} alt="Anand Typing home page on a phone" />,
  },
  {
    tags: [["Desktop App", "bg-highlight"], ["Computer Vision", "bg-primary"], ["React", "bg-extra"], ["Tauri", "bg-iris"]],
    title: "Annotator",
    text: [
      "A desktop app for labelling images and video frames, then exporting a dataset ready for training. It works fully offline, AI included.",
      "I built the drawing tools, AI object, pose and segmentation help, and export to formats such as YOLO, COCO and Pascal VOC.",
    ],
    href: "https://github.com/jyotsna-jha/Annotator",
    action: "View on GitHub",
    fill: "primary",
    shot: (
      <BrowserShot
        address="Annotator"
        desktop={{ image: annotatorDesktop, alt: "Annotator with 20 objects found and labelled by AI in a photo of a living room" }}
      />
    ),
  },
];

/** Cards slide over each other and pile up while scrolling, see `work-*` in globals.css. On short screens they are a plain list. */
export function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="work-scene overflow-x-clip border-b-[2.5px] px-3 pt-14 pb-10 lg:px-[4.9rem] lg:pt-[5rem] lg:pb-[4rem]">
      <div className="px-2 lg:px-0">
        <p className="lg:text-lg">Projects</p>
        <h2 id="work-title" className="mt-1 text-[2rem] leading-[1.2] lg:text-[3.1rem]">
          {["Featured", "Projects"].map((word, index) => (
            <span key={word}>
              <span style={{ "--i": index } as CSSProperties} className="work-word inline-block">
                {word}
              </span>{" "}
            </span>
          ))}
        </h2>
      </div>
      <ol style={{ "--last": projects.length - 1 } as CSSProperties} className="work-stack">
        {projects.map(({ tags, title, text, href, action = "Visit Website", fill, shot }, index) => (
          <li key={title} style={{ "--i": index, "--behind": projects.length - 1 - index, "--side": index % 2 ? 1 : -1 } as CSSProperties} className="work-card">
            <article className="work-sheet group relative flex h-full flex-col gap-4 border-[2.5px] bg-white p-3 shadow-[0.4rem_0.4rem_0_var(--color-ink)] lg:grid lg:grid-cols-[1fr_1.6fr] lg:gap-6 lg:p-4">
              <div
                className="work-panel @container-size relative grid place-items-center overflow-hidden lg:order-last bg-cream"
              >
                {shot}
              </div>
              <div className="flex flex-col items-start px-1 pb-1 lg:py-4 lg:pl-4">
                <ul className="flex flex-wrap gap-2">
                  {tags.map(([label, tint]) => (
                    <li key={label} className={`border-2 px-2.5 py-1 text-xs font-bold ${tint}`}>
                      {label}
                    </li>
                  ))}
                </ul>
                <h3 className="mt-2 text-2xl leading-[1.25] lg:mt-3 lg:text-[2.2rem] lg:leading-[1.2]">{title}</h3>
                {text.map((paragraph) => (
                  <p key={paragraph} className="mt-2 text-[0.85rem] leading-[1.4] sm:text-base lg:mt-3 lg:text-[1.02rem] lg:leading-[1.45]">
                    {paragraph}
                  </p>
                ))}
                {href && (
                  <p className="mt-auto pt-4">
                    <ButtonLink href={href} fill={fill} newTab>
                      {action}
                    </ButtonLink>
                  </p>
                )}
              </div>
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}
