import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/header";
import { Estimate } from "@/components/estimate";
import { AREAS, CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_HREF, FAQS, PROMISES, SERVICES, STEPS, type ServiceId } from "@/lib/quote";

export const Route = createFileRoute("/")({ component: Home });

function scrollToId(id: string) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
}

function Home() {
  const [service, setService] = useState<ServiceId>("refresh");

  function choose(id: ServiceId) {
    setService(id);
    scrollToId("estimate");
  }

  return (
    <div className="pb-24 md:pb-0">
      <Header />
      <main>
        <section className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-10 md:grid-cols-12 md:gap-12 md:py-16">
          <div className="flex flex-col md:col-span-5">
            <p className="text-sm uppercase tracking-brand text-accent">Residential cleaning · Omaha</p>
            <h1 className="mt-4 font-display text-5xl text-fg md:text-6xl">Come home to a quieter house.</h1>
            <p className="mt-5 text-lg text-muted">
              KJ Klean keeps Omaha homes cared for — recurring refreshes, deep resets, and move-ready visits, done
              with a light hand and a checklist you could follow yourself.
            </p>
            <p className="order-1 mt-5 text-sm text-fg md:order-2">
              Call{" "}
              <a className="font-medium text-primary underline" href={CONTACT_PHONE_HREF}>
                {CONTACT_PHONE}
              </a>{" "}
              or email{" "}
              <a className="underline" href={`mailto:${CONTACT_EMAIL}`}>
                {CONTACT_EMAIL}
              </a>
            </p>
            <div className="order-2 mt-8 flex flex-col gap-3 sm:flex-row md:order-1">
              <a
                href="#estimate"
                className="inline-flex h-12 items-center justify-center bg-primary px-5 text-sm font-medium text-primary-fg"
              >
                See a starting price
              </a>
              <a
                href="#services"
                className="inline-flex h-12 items-center justify-center border border-border bg-surface px-5 text-sm font-medium text-fg"
              >
                What’s included
              </a>
            </div>
          </div>
          <div className="md:col-span-7">
            <div className="bg-accent-soft p-2 md:p-3">
              <div className="relative aspect-[3/2] overflow-hidden">
                <img
                  src="/images/living.jpg"
                  alt="Sunlit living room with a cream sofa, an emerald pillow, and a marble table"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="scroll-mt-24 border-t border-border">
          <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
            <p className="text-sm uppercase tracking-brand text-accent">Services</p>
            <h2 className="mt-3 max-w-2xl font-display text-4xl text-fg md:text-5xl">
              Three ways to hand the house back to yourself.
            </h2>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {SERVICES.map((item) => (
                <article key={item.id} className="flex flex-col border border-border bg-surface">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img src={item.image} alt={item.imageAlt} className="absolute inset-0 h-full w-full object-cover" />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-sm uppercase tracking-brand text-accent">{item.kicker}</p>
                    <h3 className="mt-2 font-display text-3xl text-fg">{item.name}</h3>
                    <p className="mt-3 text-sm text-muted">{item.summary}</p>
                    <ul className="mt-4 flex-1">
                      {item.includes.map((line) => (
                        <li key={line} className="flex gap-3 py-1.5 text-sm text-fg">
                          <span className="mt-2 size-1 shrink-0 bg-accent" aria-hidden="true" />
                          {line}
                        </li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      onClick={() => choose(item.id)}
                      className="mt-6 inline-flex h-12 items-center justify-center border border-primary text-sm font-medium text-primary"
                    >
                      Price this clean
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-primary text-primary-fg">
          <div className="mx-auto grid max-w-6xl md:grid-cols-2">
            <div className="relative min-h-80">
              <img
                src="/images/bedroom.jpg"
                alt="A neatly made bed in warm morning light, with a green glass vase on an oak nightstand"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col justify-center px-5 py-14 md:px-12 md:py-20">
              <p className="text-sm uppercase tracking-brand text-accent-soft">The standard</p>
              <blockquote className="mt-4 font-display text-4xl md:text-5xl">
                A clean house should feel quiet. Not perfumed. Not rearranged. Just ready.
              </blockquote>
              <p className="mt-6 text-sm uppercase tracking-brand text-accent-soft">KJ Klean</p>
            </div>
          </div>
        </section>

        <section id="approach" className="scroll-mt-24">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-12 md:py-24">
            <div className="md:col-span-5">
              <p className="text-sm uppercase tracking-brand text-accent">Approach</p>
              <h2 className="mt-3 font-display text-4xl text-fg md:text-5xl">Nothing theatrical. A house put back in order.</h2>
              <div className="mt-8 bg-accent-soft p-2">
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src="/images/still.jpg"
                    alt="A glass spray bottle, folded sage cloths, a wood brush, and a ceramic bowl on marble"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
            <div className="md:col-span-7">
              <ol className="border-t border-border">
                {STEPS.map((step) => (
                  <li key={step.n} className="grid grid-cols-[auto_1fr] gap-5 border-b border-border py-6">
                    <span className="font-display text-3xl text-accent">{step.n}</span>
                    <div>
                      <h3 className="font-display text-3xl text-fg">{step.title}</h3>
                      <p className="mt-2 text-muted">{step.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <ul className="mt-8 grid gap-6 sm:grid-cols-2">
                {PROMISES.map((item) => (
                  <li key={item.title}>
                    <h3 className="font-display text-2xl text-fg">{item.title}</h3>
                    <p className="mt-2 text-sm text-muted">{item.body}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <Estimate service={service} onService={setService} />

        <section id="areas" className="scroll-mt-24 border-t border-border">
          <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
            <p className="text-sm uppercase tracking-brand text-accent">Where we come</p>
            <h2 className="mt-3 max-w-2xl font-display text-4xl text-fg md:text-5xl">
              Omaha, and the towns just around it.
            </h2>
            <p className="mt-4 max-w-xl text-muted">
              From Dundee brick to newer builds in Elkhorn. If you’re close and don’t see your neighborhood, ask
              anyway.
            </p>
            <ul className="mt-8 flex flex-wrap gap-2">
              {AREAS.map((area) => (
                <li key={area} className="border border-border bg-surface px-4 py-3 text-sm text-fg">
                  {area}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="questions" className="scroll-mt-24 border-t border-border">
          <div className="mx-auto max-w-3xl px-5 py-16 md:py-24">
            <p className="text-sm uppercase tracking-brand text-accent">Questions</p>
            <h2 className="mt-3 font-display text-4xl text-fg md:text-5xl">Before the first visit.</h2>
            <div className="mt-8 border-t border-border">
              {FAQS.map((item) => (
                <details key={item.q} className="group border-b border-border">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-display text-2xl text-fg">
                    {item.q}
                    <span className="text-accent group-open:hidden" aria-hidden="true">
                      +
                    </span>
                    <span className="hidden text-accent group-open:inline" aria-hidden="true">
                      –
                    </span>
                  </summary>
                  <p className="pb-5 text-muted">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
      <footer className="border-t border-border bg-primary text-primary-fg">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-12 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-display text-4xl">KJ Klean</p>
            <p className="mt-2 max-w-sm text-sm text-primary-fg">
              Residential cleaning for Omaha and the metro. Estimates on this page are starting points.
            </p>
          </div>
          <div className="text-sm">
            <a className="block font-display text-3xl text-primary-fg" href={CONTACT_PHONE_HREF}>
              {CONTACT_PHONE}
            </a>
            <a className="mt-2 block text-accent-soft underline" href={`mailto:${CONTACT_EMAIL}`}>
              {CONTACT_EMAIL}
            </a>
            <p className="mt-2 text-primary-fg">© {new Date().getFullYear()} KJ Klean</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
