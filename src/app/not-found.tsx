import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="shell flex min-h-svh flex-col items-start justify-center gap-8">
      <h1 className="section-title">This page doesn&rsquo;t exist.</h1>
      <Link href="/" className="text-link pop-link text-lg hover:no-underline">
        Back to the portfolio
      </Link>
    </main>
  );
}
