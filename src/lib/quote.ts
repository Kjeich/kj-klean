export type ServiceId = "refresh" | "deep" | "move";
export type CadenceId = "once" | "weekly" | "biweekly" | "monthly";
export type ExtraId = "oven" | "fridge" | "windows" | "laundry";

export const CONTACT_EMAIL = "k.92.eich@gmail.com";
export const CONTACT_PHONE = "308-655-1822";
export const CONTACT_PHONE_HREF = "tel:+13086551822";

export const SERVICES: {
  id: ServiceId;
  name: string;
  kicker: string;
  summary: string;
  includes: string[];
  image: string;
  imageAlt: string;
}[] = [
  {
    id: "refresh",
    name: "Signature refresh",
    kicker: "The regular visit",
    summary:
      "A steady rhythm for a house that is lived in. Counters, baths, floors, and the everyday film that collects between weeks.",
    includes: [
      "Kitchen counters, sink, and stovetop",
      "Bathrooms, mirrors, and fixtures",
      "Dusting of open surfaces",
      "Floors vacuumed and mopped",
      "Beds made when linens are out",
      "Trash taken out",
    ],
    image: "/images/kitchen.jpg",
    imageAlt: "A bright marble kitchen with a brass faucet, a glass of water, and a lemon on linen",
  },
  {
    id: "deep",
    name: "Deep reset",
    kicker: "The first visit, or the seasonal one",
    summary:
      "For a home that has gotten ahead of you, or the first time we meet it. Slower, more detailed, still gentle with your things.",
    includes: [
      "Everything in a signature refresh",
      "Baseboards, doors, and switch plates",
      "Cabinet fronts and backsplashes",
      "Inside the microwave",
      "Extra time on baths and fixtures",
      "The corners a weekly visit skips",
    ],
    image: "/images/bath.jpg",
    imageAlt: "A serene white bathroom with folded towels, an olive plant, and brass fixtures",
  },
  {
    id: "move",
    name: "Move ready",
    kicker: "In, or out",
    summary:
      "Empty cabinets, a careful pass through every room, and a house that is ready for keys — yours, or the next person’s.",
    includes: [
      "Inside empty cabinets and drawers",
      "Appliance interiors, including oven and fridge",
      "Bathrooms and floors in full",
      "Baseboards, doors, and closets",
      "Windowsills and tracks we can reach",
      "A final walk-through of each room",
    ],
    image: "/images/entry.jpg",
    imageAlt: "A tidy entry with a wood console, a round brass mirror, and a straight runner rug",
  },
];

export const CADENCES: { id: CadenceId; name: string; note: string }[] = [
  { id: "once", name: "One visit", note: "A single appointment" },
  { id: "weekly", name: "Weekly", note: "The house never fully resets" },
  { id: "biweekly", name: "Every other week", note: "The rhythm most homes want" },
  { id: "monthly", name: "Monthly", note: "A lighter discount" },
];

export const EXTRAS: { id: ExtraId; name: string; detail: string; amount: number }[] = [
  { id: "oven", name: "Inside the oven", detail: "Racks included", amount: 45 },
  { id: "fridge", name: "Inside the fridge", detail: "Emptied by you first", amount: 35 },
  { id: "windows", name: "Interior windows", detail: "Glass we can reach", amount: 60 },
  { id: "laundry", name: "One load of laundry", detail: "Wash, dry, and fold", amount: 30 },
];

export const STEPS = [
  {
    n: "01",
    title: "Tell us the home",
    body: "Bedrooms, bathrooms, pets, and anything we should leave exactly as it is. The estimate on this page is the same math we start from.",
  },
  {
    n: "02",
    title: "Agree on the visit",
    body: "You get a starting number before anyone is on the calendar. If the house needs more than a typical clean, we say so before we book.",
  },
  {
    n: "03",
    title: "Come back to quiet",
    body: "We work room by room from a checklist. Personal things stay put. The house should feel finished, not rearranged.",
  },
];

export const PROMISES = [
  {
    title: "A checklist, every time",
    body: "The same rooms, in the same order, so a visit doesn’t depend on memory.",
  },
  {
    title: "Your products, or ours",
    body: "Leave what you prefer on the counter. Otherwise we bring simple everyday cleaners.",
  },
  {
    title: "Access, agreed ahead",
    body: "If you’ll be out, we settle a code or a key before the first visit. Nothing is assumed.",
  },
  {
    title: "A number before we start",
    body: "You see a starting estimate here. The visit is confirmed only after you ask for it.",
  },
];

export const AREAS = [
  "Omaha",
  "Dundee",
  "Benson",
  "Midtown",
  "Blackstone",
  "Aksarben",
  "Millard",
  "Elkhorn",
  "West Omaha",
  "Bellevue",
  "Papillion",
  "La Vista",
  "Gretna",
  "Ralston",
  "Council Bluffs",
];

export const FAQS: { q: string; a: string }[] = [
  {
    q: "Is the price on this page the final bill?",
    a: "It’s a starting estimate for a typical home in ordinary condition. A kitchen that hasn’t been touched in a long time, construction dust, or a heavy move-out is priced after we understand the scope — before we book.",
  },
  {
    q: "Do I need to be home?",
    a: "No. Plenty of visits happen while you’re at work or out with the kids. We’ll confirm how we get in, and how you’d like us to leave.",
  },
  {
    q: "What should I do before you arrive?",
    a: "A path through each room is the helpful part — toys and laundry off the floors if you can. Dishes can wait. We clean; we don’t sort through personal piles unless you ask.",
  },
  {
    q: "What about pets?",
    a: "Tell us who lives there. Closed doors, crates, and a note about a nervous dog are all welcome. We won’t let anyone out.",
  },
  {
    q: "How do recurring visits work?",
    a: "Weekly and every-other-week refreshes cost less per visit because the house never fully slides back. You can pause when you travel. Deep resets and move-ready cleans are scheduled once.",
  },
  {
    q: "How far do you come?",
    a: "Omaha and the close-in metro, including Bellevue, Papillion, La Vista, Gretna, Ralston, and Council Bluffs. If you’re just past that, ask — sometimes the answer is yes.",
  },
];

const BED_BASE = [0, 120, 145, 175, 210, 250, 295];

export type QuoteLine = { label: string; amount: number };

export type QuoteInput = {
  beds: number;
  baths: number;
  service: ServiceId;
  cadence: CadenceId;
  extras: ExtraId[];
};

function round5(n: number) {
  return Math.round(n / 5) * 5;
}

export function bedLabel(beds: number) {
  if (beds >= 6) return "6+ bedrooms";
  if (beds === 1) return "1 bedroom";
  return `${beds} bedrooms`;
}

export function bathLabel(baths: number) {
  if (baths >= 5) return "5+ bathrooms";
  if (baths === 1) return "1 bathroom";
  return `${baths} bathrooms`;
}

export function serviceName(id: ServiceId) {
  return SERVICES.find((s) => s.id === id)?.name ?? "Visit";
}

export function cadenceName(id: CadenceId) {
  return CADENCES.find((c) => c.id === id)?.name ?? "One visit";
}

export function money(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
}

export function quote(input: QuoteInput): { total: number; lines: QuoteLine[]; perVisit: boolean } {
  const beds = Math.min(6, Math.max(1, input.beds));
  const baths = Math.min(5, Math.max(1, input.baths));
  const home = round5((BED_BASE[beds] ?? 295) + Math.max(0, baths - 1) * 22);
  const lines: QuoteLine[] = [{ label: `${bedLabel(beds)}, ${bathLabel(baths)}`, amount: home }];
  let running = home;

  if (input.service === "deep") {
    const next = round5(home * 1.6);
    lines.push({ label: "Deep reset", amount: next - home });
    running = next;
  } else if (input.service === "move") {
    const next = round5(home * 1.9);
    lines.push({ label: "Move-ready detail", amount: next - home });
    running = next;
  }

  const perVisit = input.service === "refresh" && input.cadence !== "once";
  if (perVisit) {
    const mult = input.cadence === "weekly" ? 0.78 : input.cadence === "biweekly" ? 0.88 : 0.95;
    const next = round5(running * mult);
    lines.push({ label: cadenceName(input.cadence), amount: next - running });
    running = next;
  }

  for (const id of input.extras) {
    if (input.service === "move" && (id === "oven" || id === "fridge")) continue;
    const extra = EXTRAS.find((e) => e.id === id);
    if (!extra) continue;
    lines.push({ label: extra.name, amount: extra.amount });
    running += extra.amount;
  }

  return { total: running, lines, perVisit };
}

export function requestText(input: QuoteInput & {
  total: number;
  name: string;
  email: string;
  phone: string;
  neighborhood: string;
  timing: string;
  notes: string;
}) {
  const { lines } = quote(input);
  const breakdown = lines
    .map((line) => `  ${line.label}: ${line.amount < 0 ? "-" : ""}${money(Math.abs(line.amount))}`)
    .join("\n");
  return [
    "KJ Klean visit request",
    "",
    `Service: ${serviceName(input.service)}`,
    `Cadence: ${input.service === "refresh" ? cadenceName(input.cadence) : "One visit"}`,
    `Home: ${bedLabel(input.beds)}, ${bathLabel(input.baths)}`,
    `Starting estimate: ${money(input.total)}${input.service === "refresh" && input.cadence !== "once" ? " per visit" : ""}`,
    "",
    "Breakdown:",
    breakdown,
    "",
    `Name: ${input.name}`,
    `Email: ${input.email}`,
    `Phone: ${input.phone || "—"}`,
    `Neighborhood: ${input.neighborhood || "—"}`,
    `Timing: ${input.timing || "—"}`,
    `Notes: ${input.notes || "—"}`,
  ].join("\n");
}
