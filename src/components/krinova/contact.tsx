import { ArrowUpRight, Download, Mail, MapPin } from "lucide-react";
import { profile, socials } from "@/content/profile";
import { ContactForm, CopyButton } from "./contact-form";
import { reveal } from "./reveal";
import { BrandIcon, Words } from "./ui";

const socialIcons = { LinkedIn: "linkedin", GitHub: "github" } as const;

const card = "border-2 bg-white";

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="grid gap-12 px-5 py-14 lg:grid-cols-[1fr_37rem] lg:gap-[3.75rem] lg:px-[5.1rem] lg:py-[5rem]"
    >
      <div>
        <p {...reveal("up")} className="lg:text-lg">Contact</p>
        <h2 id="contact-title" className="mt-1 text-[2rem] leading-[1.2] lg:text-[3.1rem]">
          <Words>Let’s build something useful</Words>
        </h2>
        <p {...reveal("up", 2)} className="mt-4 max-w-[30rem] leading-[1.45] lg:text-[1.1rem]">
          Whether it&rsquo;s a role, a project or a question about my work, send me a message. It comes straight to my inbox.
        </p>

        <div {...reveal("left")} className={`hard-shadow mt-9 flex flex-wrap items-center gap-x-4 gap-y-3 p-4 lg:p-5 ${card}`}>
          <span className="grid size-11 shrink-0 place-items-center rounded-full border-2 bg-highlight">
            <Mail aria-hidden size="1.3rem" strokeWidth={1.9} />
          </span>
          <p className="flex-1 whitespace-nowrap">
            <span className="block text-sm">Email </span>
            <a href={`mailto:${profile.email}`} className="inline-block py-1 font-display font-medium lg:text-[1.2rem]">
              {profile.email}
            </a>
          </p>
          <CopyButton text={profile.email} label="Copy" what="email address" />
        </div>

        <ul className="mt-5 grid grid-cols-2 gap-5">
          {socials.map(({ label, href }, index) => (
            <li key={label} {...reveal("pop", index + 1)}>
              <a href={href} target="_blank" rel="noopener noreferrer" className={`pressable flex items-center gap-3 p-4 font-display font-medium lg:text-lg ${card}`}>
                <BrandIcon name={socialIcons[label]} className="size-5 shrink-0 lg:size-6" />
                {label}
                <span className="sr-only"> (opens in a new tab)</span>
                <ArrowUpRight aria-hidden size="1.1em" strokeWidth={1.75} className="ml-auto shrink-0 lg:max-xl:hidden" />
              </a>
            </li>
          ))}
        </ul>

        <ul {...reveal("up", 2)} className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 font-medium">
          <li className="flex items-center gap-2">
            <MapPin aria-hidden size="1.2em" strokeWidth={1.9} />
            {profile.location}
          </li>
          <li>
            <a href={profile.resume} download className="pop-link">
              <Download aria-hidden size="1.15em" strokeWidth={1.9} className="mr-2 inline-block align-[-0.15em]" />
              Download my CV
            </a>
          </li>
        </ul>
      </div>

      <ContactForm />
    </section>
  );
}
