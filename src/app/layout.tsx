import type { Metadata, Viewport } from "next";
import { Montserrat, Parkinsans } from "next/font/google";
import { profile, siteUrl } from "@/content/profile";
import "./globals.css";

const montserrat = Montserrat({ variable: "--font-montserrat", subsets: ["latin"] });
const parkinsans = Parkinsans({ variable: "--font-parkinsans", subsets: ["latin"] });

const title = `${profile.name}, ${profile.title} in Nepal`;
const description = `${profile.name} is a full-stack developer in ${profile.location}, building web apps and computer vision software with React, Next.js, TypeScript and Python.`;
/** Shown next to the picture when somebody shares the link. */
const shared = {
  title: `${profile.name}, ${profile.title} at TheLayman.AI`,
  description: "Full-stack developer at TheLayman.AI, building web apps and computer vision software with React, Next.js, TypeScript and Python.",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s | ${profile.name}` },
  description,
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    firstName: "Jyotsna",
    lastName: "Jha",
    url: "/",
    siteName: profile.name,
    ...shared,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", ...shared },
};

export const viewport: Viewport = { themeColor: "#c5a1ff", colorScheme: "light" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // The opening question marks the page before React starts, see intro-script.ts.
    <html
      suppressHydrationWarning
      lang="en"
      data-scroll-behavior="smooth"
      className={`${montserrat.variable} ${parkinsans.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
