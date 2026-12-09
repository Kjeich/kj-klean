import { useMemo, useState, type FormEvent, type ReactNode } from "react";
import { Minus, Plus } from "lucide-react";
import {
  CADENCES,
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_PHONE_HREF,
  EXTRAS,
  SERVICES,
  bathLabel,
  bedLabel,
  cadenceName,
  money,
  quote,
  requestText,
  serviceName,
  type CadenceId,
  type ExtraId,
  type ServiceId,
} from "@/lib/quote";

const TIMING = ["Weekday morning", "Weekday afternoon", "Saturday", "I'm flexible"];

type Fields = {
  name: string;
  email: string;
  phone: string;
  neighborhood: string;
  timing: string;
  notes: string;
};

const EMPTY: Fields = {
  name: "",
  email: "",
  phone: "",
  neighborhood: "",
  timing: "I'm flexible",
  notes: "",
};

function scrollToId(id: string) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
}

export function Estimate({
  service,
  onService,
}: {
  service: ServiceId;
  onService: (id: ServiceId) => void;
}) {
  const [beds, setBeds] = useState(3);
  const [baths, setBaths] = useState(2);
  const [cadence, setCadence] = useState<CadenceId>("biweekly");
  const [extras, setExtras] = useState<ExtraId[]>([]);
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [sent, setSent] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const result = useMemo(
    () => quote({ beds, baths, service, cadence, extras }),
    [beds, baths, service, cadence, extras],
  );

  function toggleExtra(id: ExtraId) {
    if (service === "move" && (id === "oven" || id === "fridge")) return;
    setExtras((cur) => (cur.includes(id) ? cur.filter((item) => item !== id) : [...cur, id]));
  }

  function setField<K extends keyof Fields>(key: K, value: Fields[K]) {
    setFields((cur) => ({ ...cur, [key]: value }));
    setErrors((cur) => ({ ...cur, [key]: undefined }));
  }

  function validate() {
    const next: Partial<Record<keyof Fields, string>> = {};
    if (fields.name.trim().length < 2) next.name = "Add your name so we know who to answer.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) {
      next.email = "Add an email we can reply to.";
    }
    const digits = fields.phone.replace(/\D/g, "");
    if (fields.phone.trim() && digits.length < 7) next.phone = "That phone number looks short.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function buildBody() {
    return requestText({
      beds,
      baths,
      service,
      cadence,
      extras,
      total: result.total,
      name: fields.name.trim(),
      email: fields.email.trim(),
      phone: fields.phone.trim(),
      neighborhood: fields.neighborhood.trim(),
      timing: fields.timing,
      notes: fields.notes.trim(),
    });
  }

  function openMail(body: string) {
    const subject = encodeURIComponent(`Visit request from ${fields.name.trim()}`);
    const href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${encodeURIComponent(body)}`;
    const link = document.createElement("a");
    link.href = href;
    link.click();
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!validate()) return;
    const body = buildBody();
    setSent(body);
    setCopied(false);
    openMail(body);
  }

  async function copySummary() {
    if (!sent) return;
    try {
      await navigator.clipboard.writeText(sent);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section id="estimate" className="scroll-mt-24 border-t border-border bg-bg">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:py-24 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <p className="text-sm uppercase tracking-brand text-accent">Estimate</p>
          <h2 className="mt-3 font-display text-4xl text-fg md:text-5xl">A starting number, before anyone is booked.</h2>
          <p className="mt-4 max-w-xl text-muted">
            Describe the home. The figure updates as you go. It is a starting point for an ordinary clean — not a surprise on the day.
          </p>

          <fieldset className="mt-8">
            <legend className="text-sm font-medium text-fg">The visit</legend>
            <div className="mt-3 grid gap-3">
              {SERVICES.map((item) => {
                const selected = item.id === service;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => onService(item.id)}
                    className={
                      selected
                        ? "border border-primary bg-accent-soft px-4 py-4 text-left"
                        : "border border-border bg-surface px-4 py-4 text-left hover:border-accent"
                    }
                  >
                    <span className="block font-display text-2xl text-fg">{item.name}</span>
                    <span className="mt-1 block text-sm text-muted">{item.kicker}</span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          <div className="mt-8 grid grid-cols-2 gap-3">
            <Stepper
              label="Bedrooms"
              display={beds >= 6 ? "6+" : String(beds)}
              hint={bedLabel(beds)}
              onLess={() => setBeds((n) => Math.max(1, n - 1))}
              onMore={() => setBeds((n) => Math.min(6, n + 1))}
              lessDisabled={beds <= 1}
              moreDisabled={beds >= 6}
            />
            <Stepper
              label="Bathrooms"
              display={baths >= 5 ? "5+" : String(baths)}
              hint={bathLabel(baths)}
              onLess={() => setBaths((n) => Math.max(1, n - 1))}
              onMore={() => setBaths((n) => Math.min(5, n + 1))}
              lessDisabled={baths <= 1}
              moreDisabled={baths >= 5}
            />
          </div>

          <fieldset className="mt-8">
            <legend className="text-sm font-medium text-fg">How often</legend>
            <p className="mt-1 text-sm text-muted">
              {service === "refresh"
                ? "Recurring refreshes cost less per visit."
                : "Deep resets and move-ready cleans are scheduled once."}
            </p>
            <div className="mt-3 grid grid-cols-2 gap-3">
              {CADENCES.map((item) => {
                const selected = service === "refresh" && cadence === item.id;
                const locked = service !== "refresh";
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={selected}
                    disabled={locked}
                    onClick={() => setCadence(item.id)}
                    className={
                      selected
                        ? "min-h-16 border border-primary bg-accent-soft px-3 py-3 text-left"
                        : "min-h-16 border border-border bg-surface px-3 py-3 text-left enabled:hover:border-accent disabled:opacity-50"
                    }
                  >
                    <span className="block text-sm font-medium text-fg">{item.name}</span>
                    <span className="mt-1 block text-sm text-muted">{item.note}</span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          <fieldset className="mt-8">
            <legend className="text-sm font-medium text-fg">Add if you want them</legend>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {EXTRAS.map((item) => {
                const included = service === "move" && (item.id === "oven" || item.id === "fridge");
                const selected = included || extras.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => toggleExtra(item.id)}
                    className={
                      selected
                        ? "min-h-16 border border-primary bg-accent-soft px-4 py-3 text-left"
                        : "min-h-16 border border-border bg-surface px-4 py-3 text-left hover:border-accent"
                    }
                  >
                    <span className="flex items-baseline justify-between gap-3">
                      <span className="text-sm font-medium text-fg">{item.name}</span>
                      <span className="shrink-0 text-sm tabular-nums text-muted">
                        {included ? "Included" : `+${money(item.amount)}`}
                      </span>
                    </span>
                    <span className="mt-1 block text-sm text-muted">{item.detail}</span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          <form id="request" onSubmit={onSubmit} className="mt-10 scroll-mt-24 border-t border-border pt-8" noValidate>
            <h3 className="font-display text-3xl text-fg">Request this visit</h3>
            <p className="mt-2 text-sm text-muted">
              Email{" "}
              <a className="text-primary underline" href={`mailto:${CONTACT_EMAIL}`}>
                {CONTACT_EMAIL}
              </a>{" "}
              or call{" "}
              <a className="text-primary underline" href={CONTACT_PHONE_HREF}>
                {CONTACT_PHONE}
              </a>
              . The button opens an email with your estimate filled in. Nothing is stored on this site.
            </p>

            {sent ? (
              <div className="mt-6 border border-primary bg-surface p-5">
                <p className="font-display text-3xl text-fg">Your request is ready.</p>
                <p className="mt-2 text-muted">
                  If your mail app didn’t open, copy the summary and send it to{" "}
                  <a className="text-primary underline" href={`mailto:${CONTACT_EMAIL}`}>
                    {CONTACT_EMAIL}
                  </a>
                  .
                </p>
                <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => openMail(sent)}
                    className="inline-flex h-12 items-center justify-center bg-primary px-5 text-sm font-medium text-primary-fg"
                  >
                    Open email again
                  </button>
                  <button
                    type="button"
                    onClick={copySummary}
                    className="inline-flex h-12 items-center justify-center border border-border bg-surface px-5 text-sm font-medium text-fg"
                  >
                    {copied ? "Copied" : "Copy summary"}
                  </button>
                </div>
              </div>
            ) : (
              <div className="mt-6 grid gap-4">
                <Field label="Name" error={errors.name}>
                  <input
                    className={`${fieldClass} h-12`}
                    autoComplete="name"
                    value={fields.name}
                    onChange={(e) => setField("name", e.target.value)}
                  />
                </Field>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Email" error={errors.email}>
                    <input
                      className={`${fieldClass} h-12`}
                      type="email"
                      autoComplete="email"
                      inputMode="email"
                      value={fields.email}
                      onChange={(e) => setField("email", e.target.value)}
                    />
                  </Field>
                  <Field label="Phone" optional error={errors.phone}>
                    <input
                      className={`${fieldClass} h-12`}
                      type="tel"
                      autoComplete="tel"
                      inputMode="tel"
                      value={fields.phone}
                      onChange={(e) => setField("phone", e.target.value)}
                    />
                  </Field>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Neighborhood" optional>
                    <input
                      className={`${fieldClass} h-12`}
                      placeholder="Dundee, Elkhorn, Bellevue"
                      value={fields.neighborhood}
                      onChange={(e) => setField("neighborhood", e.target.value)}
                    />
                  </Field>
                  <Field label="Timing">
                    <select
                      className={`${fieldClass} h-12`}
                      value={fields.timing}
                      onChange={(e) => setField("timing", e.target.value)}
                    >
                      {TIMING.map((item) => (
                        <option key={item}>{item}</option>
                      ))}
                    </select>
                  </Field>
                </div>
                <Field label="Anything we should know" optional>
                  <textarea
                    className={`${fieldClass} min-h-28 py-3`}
                    value={fields.notes}
                    onChange={(e) => setField("notes", e.target.value)}
                    placeholder="Pets, a lockbox, rooms to skip"
                  />
                </Field>
                <button
                  type="submit"
                  className="inline-flex h-12 items-center justify-center bg-primary px-5 text-sm font-medium text-primary-fg"
                >
                  Email this request · {money(result.total)}
                </button>
              </div>
            )}
          </form>
        </div>

        <div className="lg:col-span-5">
          <div className="bg-primary p-6 text-primary-fg md:p-8 lg:sticky lg:top-24">
            <p className="text-sm uppercase tracking-brand text-accent-soft">
              {result.perVisit ? "Per visit, starting at" : "Starting estimate"}
            </p>
            <p className="mt-3 font-display text-6xl tabular-nums leading-none">{money(result.total)}</p>
            <p className="mt-3 text-sm text-primary-fg">
              {serviceName(service)}
              {service === "refresh" ? ` · ${cadenceName(cadence)}` : ""}
              {" · "}
              {bedLabel(beds)}, {bathLabel(baths)}
            </p>
            <ul className="mt-6 border-t border-primary-fg/20 pt-4">
              {result.lines.map((line) => (
                <li key={line.label} className="flex items-baseline justify-between gap-4 py-2 text-sm">
                  <span>{line.label}</span>
                  <span className="tabular-nums">
                    {line.amount < 0 ? `−${money(Math.abs(line.amount))}` : money(line.amount)}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-primary-fg">
              Typical homes in ordinary condition. We’ll tell you if a visit needs more, before it is booked.
            </p>
            <a
              href="#request"
              className="mt-6 hidden h-12 items-center justify-center border border-accent-soft text-sm font-medium text-primary-fg lg:flex"
            >
              Request this visit
            </a>
          </div>
        </div>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-surface md:hidden">
        <div
          className="flex items-center justify-between gap-3 px-4 py-3"
          style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
        >
          <div>
            <p className="text-sm text-muted">{result.perVisit ? "Per visit" : "Starting"}</p>
            <p className="font-display text-3xl tabular-nums leading-none text-fg">{money(result.total)}</p>
          </div>
          <button
            type="button"
            onClick={() => scrollToId("request")}
            className="inline-flex h-12 items-center bg-primary px-4 text-sm font-medium text-primary-fg"
          >
            Request this visit
          </button>
        </div>
      </div>
    </section>
  );
}

const fieldClass = "w-full border border-border bg-surface px-3 text-fg placeholder:text-muted";

function Field({
  label,
  optional,
  error,
  children,
}: {
  label: string;
  optional?: boolean;
  error?: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 flex items-baseline justify-between text-sm text-fg">
        {label}
        {optional ? <span className="text-muted">Optional</span> : null}
      </span>
      {children}
      {error ? <span className="mt-2 block text-sm text-primary">{error}</span> : null}
    </label>
  );
}

function Stepper({
  label,
  display,
  hint,
  onLess,
  onMore,
  lessDisabled,
  moreDisabled,
}: {
  label: string;
  display: string;
  hint: string;
  onLess: () => void;
  onMore: () => void;
  lessDisabled: boolean;
  moreDisabled: boolean;
}) {
  return (
    <div className="border border-border bg-surface px-2 py-3">
      <p className="sr-only">{hint}</p>
      <div className="flex items-center justify-between">
        <button
          type="button"
          className="grid size-11 place-items-center text-fg disabled:opacity-40"
          aria-label={`Fewer ${label.toLowerCase()}`}
          onClick={onLess}
          disabled={lessDisabled}
        >
          <Minus />
        </button>
        <div className="text-center">
          <div className="font-display text-4xl tabular-nums leading-none text-fg">{display}</div>
          <div className="mt-1 text-sm text-muted">{label}</div>
        </div>
        <button
          type="button"
          className="grid size-11 place-items-center text-fg disabled:opacity-40"
          aria-label={`More ${label.toLowerCase()}`}
          onClick={onMore}
          disabled={moreDisabled}
        >
          <Plus />
        </button>
      </div>
    </div>
  );
}
