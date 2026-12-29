import Image, { type StaticImageData } from "next/image";
import { LayoutDashboard, ScanEye } from "lucide-react";
import surajPhoto from "@/assets/people/suraj-agrahari.webp";
import { experience, profile, socials, xProfile } from "@/content/profile";
import { HeroArtwork } from "./artwork";
import { HeroTyping } from "./hero-typing";
import { reveal } from "./reveal";
import { Typed } from "./typed";
import { BrandIcon, ButtonLink, Sparkle, Words } from "./ui";

export function Hero() {
  return (
    <section className="grid items-center border-b-[2.5px] px-5 pt-8 pb-10 lg:min-h-[42rem] lg:grid-cols-[1fr_41rem] lg:gap-4 lg:pt-4 lg:pb-[4.5rem] lg:pr-[3rem] lg:pl-[4.9rem]">
      <div className="lg:translate-y-7 order-last mt-8 text-center lg:order-none lg:mt-0 lg:text-left">
        <p className="hero-rise font-display text-lg font-medium lg:text-[1.6rem]">Hi, I&rsquo;m {profile.name}</p>
        <h1 className="hero-rise [--d:1] mt-1 text-[2rem] leading-[1.32] tracking-[-0.02em] lg:text-[3.7rem] lg:leading-[1.29]">
          I build software{" "}
          <br />
          that can{" "}
          <span className="hero-stamp ml-1 inline-block rotate-[4.5deg] border-2 bg-highlight px-2 pt-0.5 pb-1.5 leading-[1.16] lg:ml-2 lg:px-3 lg:pt-0.5 lg:pb-2.5">
            <Typed order={1}>really see</Typed>
          </span>
        </h1>
        <p className="hero-rise [--d:3] mx-auto mt-4 max-w-[22rem] text-sm leading-[1.45] lg:mx-0 lg:mt-5 lg:max-w-[33rem] lg:text-[1.1rem] lg:leading-[1.45]">
          I&rsquo;m a full-stack developer at The Layman AI. I take computer vision products from the live camera stream,
          through the trained model, to the screen people use.
        </p>
        <p className="hero-rise [--d:4] mt-7 lg:mt-9">
          <ButtonLink href="#work" fill="primary">
            <Typed order={2}>See My Work</Typed>
          </ButtonLink>
        </p>
      </div>
      <div className="mx-auto w-full max-w-[26rem] lg:max-w-[36.5rem]">
        <HeroArtwork />
      </div>
      <HeroTyping />
    </section>
  );
}

const roleStyles = [
  { icon: ScanEye, fill: "bg-primary" },
  { icon: LayoutDashboard, fill: "bg-extra" },
] as const;

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="border-b-[2.5px]">
      <div className="border-b-[2.5px] px-5 py-3 lg:px-[4.9rem] lg:py-5">
        <p {...reveal("up")} className="text-xs lg:text-base">Where I&rsquo;ve worked</p>
        <h2 id="experience-title" className="text-lg leading-tight lg:text-[1.95rem]">
          <Words>Experience</Words>
        </h2>
      </div>
      <ol className="mx-5 divide-y-[2.5px] border-x-[2.5px] lg:mx-[5.1rem] lg:grid lg:grid-cols-2 lg:divide-x-[2.5px] lg:divide-y-0">
        {experience.map(({ company, position, period, place, summary, contributions, stack }, index) => {
          const { icon: Icon, fill } = roleStyles[index % roleStyles.length];
          return (
            <li key={company} className="px-5 py-7 lg:row-span-2 lg:grid lg:grid-rows-subgrid lg:px-[2.4rem] lg:py-10">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span
                    {...reveal("stamp")}
                    className={`grid size-14 place-items-center rounded-full border-[1.5px] shadow-[2px_3px_0_var(--color-ink)] lg:size-20 ${fill}`}
                  >
                    <Icon aria-hidden strokeWidth={1.75} className="size-7 lg:size-10" />
                  </span>
                  <p {...reveal("right", 1)} className="hard-shadow border-2 bg-highlight px-2.5 py-1 text-xs font-bold lg:px-3.5 lg:py-1.5 lg:text-sm">{period}</p>
                </div>
                <h3 {...reveal("up")} className="mt-5 text-2xl leading-tight lg:mt-6 lg:text-[1.9rem]">{position}</h3>
                <p {...reveal("up", 1)} className="mt-1 font-semibold lg:text-lg">
                  {company}, {place}
                </p>
                <p {...reveal("up", 2)} className="mt-3 text-[0.95rem] leading-[1.4] lg:text-base lg:leading-[1.4]">{summary}</p>
                <ul className="mt-4 space-y-2.5 text-[0.95rem] leading-[1.4] lg:text-base lg:leading-[1.4]">
                  {contributions.map((item) => (
                    <li key={item} {...reveal(index % 2 ? "right" : "left")} className="relative pl-6">
                      <span aria-hidden className={`absolute top-[0.35em] left-0 size-3 border-2 ${fill}`} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              {/* Second row of the shared grid, so the tags of both jobs start on one line. */}
              <ul aria-label="Technologies" className="flex flex-wrap content-start gap-2 pt-7">
                {stack.map((name, tag) => (
                  <li key={name} {...reveal("pop", tag)} className="border-2 bg-white px-2.5 py-1 text-xs font-bold">
                    {name}
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

type Quote = { name: string; role: string; text: readonly string[]; href?: string };

/**
 * The words wait for Suraj's approval, so they live in .env.development.local on this computer only: they show in
 * `npm run dev` and never reach the published site or the repository. Once approved, write them here instead.
 */
const suraj: Quote = {
  name: "Suraj Agrahari",
  role: "CEO, The Layman AI",
  href: "https://surajagrahari.com/",
  text: process.env.SURAJ_REVIEW_DRAFT?.split("|") ?? [],
};
const showSuraj = suraj.text.length > 0;

const farman: Quote = {
  name: "Farman Khan",
  role: "Anand Typing",
  text: [
    "Jyotsna built the Anand Typing website just the way we needed it, with Hindi and English typing tests all in one place.",
    "The site is clean and simple, so learners can start practising straight away.",
  ],
};

const subhash: Quote = {
  name: "Subhash Yadav",
  role: "Pi Variable Solutions",
  text: [
    "We needed a website that presents our company professionally, and Jyotsna delivered exactly that.",
    "Communication was easy from start to finish, and our feedback was always taken seriously. I would gladly work with Jyotsna again.",
  ],
};

function Testimonial({ quote, photo, back, disc, large = false }: { quote: Quote; photo?: StaticImageData; back: string; disc: string; large?: boolean }) {
  return (
    <figure className="relative">
      <div {...reveal("fan", 3)} aria-hidden className={`absolute inset-y-0 -right-3 left-3 border-2 lg:-right-5 lg:left-5 ${back} ${large ? "rotate-[5deg]" : "-rotate-[5deg]"}`} />
      <div {...reveal(large ? "right" : "left")} className={`hard-shadow relative border-2 bg-primary ${large ? "p-6 lg:p-9" : "p-6 lg:px-7 lg:py-6"}`}>
        <figcaption className="flex items-center gap-5">
          <span
            className={`grid shrink-0 place-items-center overflow-hidden rounded-full border-2 font-display text-2xl font-medium lg:text-[1.85rem] shadow-[2px_3px_0_var(--color-ink)] ${disc} ${large ? "size-16 lg:size-[6.2rem]" : "size-16 lg:size-20"}`}
          >
            {photo ? (
              <Image src={photo} alt="" className="size-full object-cover" />
            ) : (
              <span aria-hidden>
                {quote.name
                  .split(" ")
                  .map((word) => word[0])
                  .join("")}
              </span>
            )}
          </span>
          <span>
            <span className={`block font-display font-medium ${large ? "text-2xl lg:text-[2.1rem]" : "text-2xl lg:text-[1.85rem]"} leading-tight`}>
              {quote.href ? (
                <a href={quote.href} target="_blank" rel="noopener noreferrer" className="inline-block origin-left transition-transform duration-200 hover:scale-105 motion-reduce:transition-none">
                  {quote.name}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : (
                quote.name
              )}
            </span>
            <span className={`block text-xs ${large ? "lg:text-[0.95rem]" : ""}`}>{quote.role}</span>
          </span>
        </figcaption>
        <blockquote className={`mt-5 leading-[1.22] tracking-[-0.045em] ${large ? "lg:mt-8 lg:text-[1.27rem]" : "lg:text-[1.15rem]"}`}>
          {quote.text.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </blockquote>
      </div>
    </figure>
  );
}

export function Testimonials() {
  return (
    <section aria-labelledby="clients-title" className="overflow-hidden border-b-[2.5px]">
      <h2 id="clients-title" className="border-b-[2.5px] bg-white py-5 text-center text-lg lg:py-8 lg:text-[1.9rem] lg:leading-[1.3]">
        <Words>{showSuraj ? "What people say about working with me" : "What my clients say about me"}</Words>
      </h2>
      <div className="grid gap-16 px-7 py-14 lg:grid-cols-[minmax(0,30.8rem)_minmax(0,37.8rem)] lg:items-center lg:justify-between lg:py-[5.5rem] lg:pr-[7.2rem] lg:pl-[5.1rem]">
        {showSuraj && (
          <div className="relative lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <Testimonial quote={suraj} photo={surajPhoto} back="bg-extra" disc="bg-extra" large />
            <Sparkle className="-right-8 -bottom-12 size-24 lg:-right-14 lg:-bottom-16 lg:size-32" />
          </div>
        )}
        <div className="relative">
          <Testimonial quote={farman} back="bg-highlight" disc="bg-highlight" />
          <Sparkle className="-top-10 -right-8 size-20" />
        </div>
        <div className="relative">
          <Testimonial quote={subhash} back="bg-panel" disc="bg-panel" large={!showSuraj} />
          {!showSuraj && <Sparkle className="-right-8 -bottom-12 size-24 lg:-right-14 lg:-bottom-16 lg:size-32" />}
        </div>
      </div>
    </section>
  );
}

const socialIcons = { LinkedIn: "linkedin", GitHub: "github", X: "x" } as const;
const footerLinks = [...socials, ...(xProfile ? [{ label: "X", href: xProfile } as const] : [])];

export function Footer() {
  return (
    <footer className="flex flex-wrap overflow-x-clip items-center justify-between gap-x-10 gap-y-6 bg-ink px-5 py-10 text-white lg:px-[5.1rem] lg:py-[3.9rem]">
      <div {...reveal("up")}>
        <p className="font-display text-[1.85rem] leading-tight font-medium">{profile.name}</p>
        <p>{profile.title}</p>
      </div>
      <ul className="lg:mr-[3.5rem] flex gap-3">
        {footerLinks.map(({ label, href }, index) => (
          <li key={label} {...reveal("stamp", index + 1)}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              title={label}
              className="grid size-12 place-items-center border-2 border-white transition-colors hover:border-highlight hover:bg-highlight hover:text-ink focus-visible:outline-white"
            >
              <BrandIcon name={socialIcons[label]} className="size-5" />
              <span className="sr-only">{label} (opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </footer>
  );
}
