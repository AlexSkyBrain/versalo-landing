import HeroVisual from "@/components/HeroVisual";
import SignupForm from "@/components/SignupForm";

const benefits = [
  {
    title: "One click, thirty storefronts",
    body: "Push your catalog, collections, and checkout copy into 30 languages without exporting spreadsheets or hiring freelancers.",
  },
  {
    title: "Keeps Shopify structure intact",
    body: "Versalo maps translations to your existing theme sections and product fields, so layout, SEO handles, and apps keep working.",
  },
  {
    title: "Live before the weekend",
    body: "Connect your store Monday, review suggested copy mid-week, and open new markets by Friday with a single publish.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-foam text-ink">
      <header className="hero-atmosphere relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 opacity-40 [background-image:radial-gradient(#1f7a4d22_1px,transparent_1px)] [background-size:18px_18px]" />

        <div className="relative mx-auto grid min-h-[100svh] w-full max-w-6xl items-center gap-10 px-5 pb-16 pt-8 sm:px-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-12 lg:pb-20 lg:pt-10">
          <div className="max-w-xl">
            {/* Brand + H1 paint immediately (no opacity-0 entrance) so LCP can measure. */}
            <p className="font-display text-3xl font-bold tracking-tight text-leaf-deep sm:text-4xl">
              Versalo
            </p>
            <h1 className="mt-5 font-display text-[2.15rem] font-extrabold leading-[1.08] tracking-tight text-ink text-balance sm:text-5xl lg:text-[3.35rem]">
              Sell in 30 languages by Friday
            </h1>
            <p className="animate-rise-in mt-5 max-w-md text-base leading-relaxed text-ink-soft sm:text-lg">
              Translate your Shopify store into thirty languages in one click —
              so international buyers check out without leaving your brand.
            </p>
            <div className="animate-rise-in delay-1 mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#pricing"
                className="inline-flex items-center justify-center rounded-lg bg-leaf px-5 py-3 text-sm font-semibold text-white transition hover:bg-leaf-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf"
              >
                Get Starter for $19/mo
              </a>
              <a
                href="#benefits"
                className="inline-flex items-center justify-center rounded-lg border border-sand bg-white/70 px-5 py-3 text-sm font-semibold text-ink transition hover:border-leaf/40 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf"
              >
                See how it works
              </a>
            </div>
          </div>

          <div className="animate-fade-in delay-2 w-full min-w-0">
            <HeroVisual />
            <span className="sr-only">
              Product illustration of a Shopify store being translated into
              multiple languages
            </span>
          </div>
        </div>
      </header>

      <main>
        <section
          id="benefits"
          className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8"
        >
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Built for Shopify store owners
          </h2>
          <p className="mt-3 max-w-2xl text-ink-soft">
            Skip the agency backlog. Versalo turns your live catalog into
            multilingual storefronts without rewriting your theme.
          </p>

          <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
            {benefits.map((benefit, index) => (
              <article
                key={benefit.title}
                className="animate-rise-in min-w-0"
                style={{ animationDelay: `${0.1 * (index + 1)}s` }}
              >
                <p className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-leaf">
                  0{index + 1}
                </p>
                <h3 className="mt-3 font-display text-xl font-bold text-ink">
                  {benefit.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">
                  {benefit.body}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section
          id="pricing"
          className="border-t border-sand/80 bg-foam-deep/60"
        >
          <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[1fr_1.05fr] lg:items-start">
            <div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Simple pricing to launch this week
              </h2>
              <p className="mt-3 max-w-md text-ink-soft">
                Start with the essentials. Upgrade later when you need more
                languages, markets, or seats.
              </p>
            </div>

            <div className="rounded-2xl border border-sand bg-white p-6 shadow-[0_18px_50px_-32px_rgba(20,35,28,0.45)] sm:p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-leaf">
                Starter
              </p>
              <div className="mt-3 flex items-end gap-2">
                <span className="font-display text-5xl font-extrabold tracking-tight text-ink">
                  $19
                </span>
                <span className="mb-1.5 text-ink-mute">/month</span>
              </div>
              <ul className="mt-5 space-y-2 text-sm text-ink-soft">
                <li>30 languages for one Shopify store</li>
                <li>Product, collection, and page translation</li>
                <li>One-click publish back to Shopify</li>
              </ul>
              <SignupForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-sand/80 px-5 py-8 text-center text-sm text-ink-mute sm:px-8">
        <p>Versalo — fictional product sample for hiring evaluation.</p>
      </footer>
    </div>
  );
}
