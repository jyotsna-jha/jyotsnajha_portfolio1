import { education, profile, siteUrl, socials, xProfile } from "./profile";

const person = `${siteUrl}/#person`;

/** Tells search engines who the page is about: https://schema.org/ProfilePage */
export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": `${siteUrl}/#website`, url: siteUrl, name: profile.name, inLanguage: "en" },
    {
      "@type": "ProfilePage",
      "@id": `${siteUrl}/#page`,
      url: siteUrl,
      name: `${profile.name}, ${profile.title}`,
      isPartOf: { "@id": `${siteUrl}/#website` },
      mainEntity: { "@id": person },
    },
    {
      "@type": "Person",
      "@id": person,
      name: profile.name,
      url: siteUrl,
      image: `${siteUrl}/opengraph-image`,
      jobTitle: profile.title,
      email: `mailto:${profile.email}`,
      address: { "@type": "PostalAddress", addressLocality: "Kathmandu", addressCountry: "NP" },
      worksFor: { "@type": "Organization", name: "The Layman AI", url: "https://thelayman.ai/" },
      alumniOf: { "@type": "CollegeOrUniversity", name: education.school },
      knowsAbout: ["Full-stack development", "Computer vision", "React", "Next.js", "TypeScript", "Python", "FastAPI"],
      sameAs: [...socials.map(({ href }) => href), ...(xProfile ? [xProfile] : [])],
    },
  ],
};
