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
