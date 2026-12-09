import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/logo";
import { CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_HREF } from "@/lib/quote";

const LINKS = [
  { href: "#services", label: "Services" },
  { href: "#approach", label: "Approach" },
  { href: "#estimate", label: "Estimate" },
  { href: "#areas", label: "Areas" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  function close() {
    setOpen(false);
  }

  return (
    <header id="top" className="sticky top-0 z-40 border-b border-border bg-bg">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <Logo />
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} className="text-sm text-fg hover:text-primary">
              {link.label}
            </a>
          ))}
          <a href={CONTACT_PHONE_HREF} className="text-sm font-medium text-primary">
            {CONTACT_PHONE}
          </a>
          <a
            href="#estimate"
            className="inline-flex h-11 items-center bg-primary px-4 text-sm font-medium text-primary-fg"
          >
            Get an estimate
          </a>
        </nav>
        <button
          type="button"
          className="grid size-11 place-items-center text-fg md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open ? (
        <nav id="mobile-nav" className="border-t border-border bg-bg px-5 py-2 md:hidden" aria-label="Mobile">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={close}
              className="flex h-12 items-center border-b border-border font-display text-2xl"
            >
              {link.label}
            </a>
          ))}
          <a
            href={CONTACT_PHONE_HREF}
            onClick={close}
            className="flex h-12 items-center border-b border-border font-display text-2xl"
          >
            {CONTACT_PHONE}
          </a>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            onClick={close}
            className="flex h-12 items-center border-b border-border text-sm"
          >
            {CONTACT_EMAIL}
          </a>
          <a
            href="#estimate"
            onClick={close}
            className="my-3 flex h-12 items-center justify-center bg-primary text-sm font-medium text-primary-fg"
          >
            Get an estimate
          </a>
        </nav>
      ) : null}
    </header>
  );
}
