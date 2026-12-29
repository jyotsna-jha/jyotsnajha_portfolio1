import { Mail, Menu } from "lucide-react";
import { profile, socials } from "@/content/profile";
import { edge } from "./ui";

const links = [
  ["Experience", "#experience"],
  ["My work", "#work"],
  ["Skills", "#skills"],
] as const;

export function Header() {
  return (
    <header id="top" className="relative z-20">
      <div className="flex h-10 items-center justify-between gap-4 border-b-[2.5px] bg-primary px-5 text-xs font-semibold lg:h-[2.9rem] lg:px-[4.9rem] lg:text-[0.95rem]">
        <p>
          <span className="hidden sm:inline">{profile.title} at </span>
          <span className="sm:hidden">Now at </span>
          <a href="https://thelayman.ai/" target="_blank" rel="noopener noreferrer" className="-my-2 inline-block py-2">
            TheLayman.AI
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </p>
        <ul className="flex gap-5 lg:gap-7">
          {socials.map(({ label, href }) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noopener noreferrer" className="pop-link">
                {label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
          <li>
            <a href={profile.resume} download className="pop-link">
              CV
            </a>
          </li>
        </ul>
      </div>

      <div className={`flex h-12 items-stretch border-b-[2.5px] font-display lg:h-[5.2rem] lg:px-[3.1rem]`}>
        <a
          href="#top"
          className={`flex items-center border-r-[2.5px] px-3 text-lg font-medium lg:w-[16.1rem] lg:border-l-[2.5px] lg:pl-10 lg:text-[1.95rem]`}
        >
          {profile.name}
        </a>
        <nav aria-label="Main" className="hidden flex-1 items-center justify-center gap-5 text-xl font-medium lg:flex">
          {links.map(([label, href]) => (
            <a key={label} href={href} className="pop-link">
              {label}
            </a>
          ))}
        </nav>
        <a
          href="#contact"
          className={`hidden w-[9.1rem] items-center justify-center border-l-[2.5px] text-xl font-medium transition-colors hover:bg-primary lg:flex`}
        >
          Hire Me
        </a>
        <a
          href={`mailto:${profile.email}`}
          aria-label="Email me"
          title="Email me"
          className="mr-[2.2rem] hidden w-[5.5rem] items-center justify-center border-x-[2.5px] bg-highlight transition-colors hover:bg-extra lg:flex"
        >
          <Mail aria-hidden strokeWidth={2} className="size-8" />
        </a>

        <details className="group ml-auto lg:hidden">
          <summary
            aria-label="Menu"
            className={`flex h-full w-14 cursor-pointer list-none items-center justify-center border-l-[2.5px] bg-highlight [&::-webkit-details-marker]:hidden`}
          >
            <Menu aria-hidden size={20} />
          </summary>
          <nav aria-label="Mobile" className={`absolute inset-x-0 top-full ${edge} border-x-0 border-t-0 bg-cream`}>
            {[...links, ["Hire Me", "#contact"] as const].map(([label, href]) => (
              <a key={label} href={href} className="block border-t-2 px-5 py-4 text-xl font-medium transition-colors first:border-t-0 hover:bg-highlight">
                {label}
              </a>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}
