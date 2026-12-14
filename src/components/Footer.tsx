import { footer, site } from "@/content";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#050508]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div className="space-y-2">
          <p className="text-lg font-semibold tracking-tight text-white">
            {site.name}
          </p>
          <p className="text-sm text-zinc-400">
            © {site.year} {site.name}. {site.location}
          </p>
        </div>
        <nav
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm"
          aria-label="Footer"
        >
          <a
            href={footer.privacyHref}
            className="text-zinc-300 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
          >
            {footer.privacyLabel}
          </a>
          <a
            href={`mailto:${site.email}`}
            className="text-zinc-300 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
          >
            {footer.contactLabel}
          </a>
          <a
            href={`mailto:${site.email}`}
            className="text-zinc-400 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
          >
            {site.email}
          </a>
        </nav>
      </div>
    </footer>
  );
}
