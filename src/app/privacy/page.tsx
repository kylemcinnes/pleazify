import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { privacy, site } from "@/content";

export const metadata: Metadata = {
  title: "Privacy",
  description: `How ${site.name} handles waitlist sign-ups and launch updates.`,
};

export default function PrivacyPage() {
  return (
    <>
      <header className="border-b border-white/10">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link
            href="/"
            className="text-lg font-semibold tracking-tight text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
          >
            {site.name}
          </Link>
          <Link
            href="/#signup"
            className="text-sm text-zinc-300 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
          >
            Get early access
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-6xl flex-1 px-4 py-16 sm:px-6">
        <div className="max-w-3xl">
          <p className="section-eyebrow">Legal</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-white">
            {privacy.title}
          </h1>
          <p className="mt-3 text-sm text-zinc-400">Updated {privacy.updated}</p>
          <p className="mt-6 text-base leading-relaxed text-zinc-300">
            {privacy.intro}
          </p>

          <div className="mt-12 space-y-10">
            {privacy.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-xl font-semibold text-white">
                  {section.heading}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-zinc-300">
                  {section.body}
                </p>
              </section>
            ))}
          </div>

          <p className="mt-12">
            <Link
              href="/"
              className="text-sm font-medium text-violet-300 transition-colors hover:text-violet-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
            >
              ← Back to home
            </Link>
          </p>
        </div>
      </main>

      <Footer />
    </>
  );
}
