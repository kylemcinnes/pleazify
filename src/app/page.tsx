import { FaqAccordion } from "@/components/FaqAccordion";
import { Footer } from "@/components/Footer";
import {
  channelIcons,
  featureIcons,
  ShieldIcon,
} from "@/components/Icons";
import { Nav } from "@/components/Nav";
import { Reveal } from "@/components/Reveal";
import { SignupForm } from "@/components/SignupForm";
import {
  channels,
  commandCenter,
  faq,
  features,
  hero,
  howItWorks,
  local,
  problem,
  security,
  signup,
  site,
  whyUs,
} from "@/content";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-violet-600 focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main" className="flex-1">
        {/* Hero */}
        <section
          id="top"
          className="relative overflow-hidden pt-28 pb-20 sm:pt-32 sm:pb-28"
          aria-labelledby="hero-heading"
        >
          <div className="pointer-events-none absolute inset-0 hero-glow" aria-hidden />
          <div className="pointer-events-none absolute inset-0 hero-grid" aria-hidden />
          <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal>
              <p className="section-eyebrow">{site.name}</p>
              <h1
                id="hero-heading"
                className="mt-4 max-w-4xl text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.05]"
              >
                {hero.headline}
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-300">
                {hero.subhead}
              </p>
              <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                <a href="#signup" className="btn-primary">
                  {hero.cta}
                </a>
                <p className="text-sm text-zinc-400">{hero.note}</p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Problem */}
        <section
          id={problem.id}
          className="border-t border-white/5 py-20 sm:py-24"
          aria-labelledby="problem-heading"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal>
              <p className="section-eyebrow">{problem.eyebrow}</p>
              <h2 id="problem-heading" className="section-title max-w-3xl">
                {problem.headline}
              </h2>
              <p className="section-body">{problem.body}</p>
            </Reveal>
          </div>
        </section>

        {/* How it works */}
        <section
          id={howItWorks.id}
          className="border-t border-white/5 py-20 sm:py-24"
          aria-labelledby="how-heading"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal>
              <p className="section-eyebrow">{howItWorks.eyebrow}</p>
              <h2 id="how-heading" className="section-title">
                {howItWorks.headline}
              </h2>
            </Reveal>
            <ol className="mt-12 grid gap-6 md:grid-cols-3">
              {howItWorks.steps.map((step, index) => (
                <Reveal key={step.title} delayMs={index * 80}>
                  <li className="card h-full p-6">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-blue-500 text-sm font-semibold text-white">
                      {index + 1}
                    </span>
                    <h3 className="mt-4 text-lg font-semibold text-white">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                      {step.body}
                    </p>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* What it does */}
        <section
          id={features.id}
          className="border-t border-white/5 py-20 sm:py-24"
          aria-labelledby="features-heading"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal>
              <div className="flex flex-wrap items-center gap-3">
                <p className="section-eyebrow">{features.eyebrow}</p>
                <span className="rounded-full border border-violet-400/30 bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-200">
                  {features.note}
                </span>
              </div>
              <h2 id="features-heading" className="section-title max-w-3xl">
                {features.headline}
              </h2>
            </Reveal>
            <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {features.items.map((item, index) => {
                const Icon = featureIcons[item.icon];
                return (
                  <Reveal key={item.title} delayMs={(index % 3) * 70}>
                    <li className="card h-full p-5">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/20 to-blue-500/20 text-violet-200">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="mt-4 text-base font-semibold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                        {item.body}
                      </p>
                    </li>
                  </Reveal>
                );
              })}
            </ul>
          </div>
        </section>

        {/* Available everywhere */}
        <section
          id={channels.id}
          className="border-t border-white/5 py-20 sm:py-24"
          aria-labelledby="channels-heading"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal>
              <p className="section-eyebrow">{channels.eyebrow}</p>
              <h2 id="channels-heading" className="section-title">
                {channels.headline}
              </h2>
              <p className="section-body">{channels.body}</p>
            </Reveal>
            <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {channels.items.map((item, index) => {
                const Icon = channelIcons[item.icon];
                return (
                  <Reveal key={item.name} delayMs={index * 60}>
                    <li className="card flex flex-col items-center gap-3 px-4 py-6 text-center">
                      <Icon className="h-7 w-7 text-violet-200" title={item.name} />
                      <span className="text-sm font-medium text-zinc-200">
                        {item.name}
                      </span>
                    </li>
                  </Reveal>
                );
              })}
            </ul>
          </div>
        </section>

        {/* Command center */}
        <section
          id={commandCenter.id}
          className="border-t border-white/5 py-20 sm:py-24"
          aria-labelledby="command-heading"
        >
          <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:items-center">
            <Reveal>
              <div className="flex flex-wrap items-center gap-3">
                <p className="section-eyebrow">{commandCenter.eyebrow}</p>
                <span className="rounded-full border border-violet-400/30 bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-200">
                  {commandCenter.badge}
                </span>
              </div>
              <h2 id="command-heading" className="section-title">
                {commandCenter.headline}
              </h2>
              <p className="section-body">{commandCenter.body}</p>
            </Reveal>

            <Reveal delayMs={100}>
              <div
                className="card relative overflow-hidden p-5 sm:p-6"
                aria-label="Dashboard mockup coming at launch"
              >
                <div className="mb-5 flex items-center justify-between gap-3">
                  <p className="font-medium text-white">
                    {commandCenter.mock.title}
                  </p>
                  <span className="rounded-full border border-white/10 px-2.5 py-1 text-xs text-zinc-400">
                    {commandCenter.badge}
                  </span>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-white/10 bg-black/30 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                      Tasks
                    </p>
                    <ul className="mt-3 space-y-3">
                      {commandCenter.mock.tasks.map((task) => (
                        <li key={task.label} className="text-sm">
                          <p className="text-zinc-200">{task.label}</p>
                          <p className="text-xs text-violet-300">{task.status}</p>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-black/30 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                      Monitoring
                    </p>
                    <ul className="mt-3 space-y-2">
                      {commandCenter.mock.monitoring.map((item) => (
                        <li key={item} className="text-sm text-zinc-300">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-black/30 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                      To-do & approvals
                    </p>
                    <ul className="mt-3 space-y-2">
                      {commandCenter.mock.todos.map((item) => (
                        <li key={item} className="text-sm text-zinc-300">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-black/30 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                      Recent activity
                    </p>
                    <ul className="mt-3 space-y-2">
                      {commandCenter.mock.activity.map((item) => (
                        <li key={item} className="text-sm text-zinc-300">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Security */}
        <section
          id={security.id}
          className="border-t border-white/5 py-20 sm:py-24"
          aria-labelledby="security-heading"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal>
              <p className="section-eyebrow">{security.eyebrow}</p>
              <h2 id="security-heading" className="section-title max-w-3xl">
                {security.headline}
              </h2>
            </Reveal>
            <ul className="mt-12 grid gap-4 md:grid-cols-3">
              {security.points.map((point, index) => (
                <Reveal key={point.title} delayMs={index * 70}>
                  <li className="card h-full p-6">
                    <ShieldIcon className="h-5 w-5 text-violet-300" />
                    <h3 className="mt-4 text-lg font-semibold text-white">
                      {point.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                      {point.body}
                    </p>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        {/* Why Pleazify */}
        <section
          id={whyUs.id}
          className="border-t border-white/5 py-20 sm:py-24"
          aria-labelledby="why-heading"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal>
              <p className="section-eyebrow">{whyUs.eyebrow}</p>
              <h2 id="why-heading" className="section-title max-w-3xl">
                {whyUs.headline}
              </h2>
              <p className="section-body">{whyUs.body}</p>
            </Reveal>
          </div>
        </section>

        {/* Built locally */}
        <section
          id={local.id}
          className="border-t border-white/5 py-20 sm:py-24"
          aria-labelledby="local-heading"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal>
              <p className="section-eyebrow">{local.eyebrow}</p>
              <h2 id="local-heading" className="section-title max-w-3xl">
                {local.headline}
              </h2>
              <p className="section-body">{local.body}</p>
            </Reveal>
          </div>
        </section>

        {/* Sign-up */}
        <section
          id={signup.id}
          className="border-t border-white/5 py-20 sm:py-24"
          aria-labelledby="signup-heading"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="card mx-auto max-w-2xl p-6 sm:p-8">
              <Reveal>
                <p className="section-eyebrow">{signup.eyebrow}</p>
                <h2 id="signup-heading" className="section-title">
                  {signup.headline}
                </h2>
                <p className="section-body mb-8">{signup.body}</p>
              </Reveal>
              <SignupForm />
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section
          id={faq.id}
          className="border-t border-white/5 py-20 sm:py-24"
          aria-labelledby="faq-heading"
        >
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <Reveal>
              <p className="section-eyebrow">{faq.eyebrow}</p>
              <h2 id="faq-heading" className="section-title">
                {faq.headline}
              </h2>
            </Reveal>
            <div className="mt-10">
              <FaqAccordion />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
