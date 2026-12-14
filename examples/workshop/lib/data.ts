import type { Lang } from "./copy";

export type Words = Record<Lang, string>;

/** The workshop's price list, in øre with VAT: the jobs extra work can be. */
export const OPERATIONS: { id: string; name: Words; priceMinor: number }[] = [
  { id: "brake-pads-front", name: { en: "Front brake pads", nb: "Bremseklosser foran" }, priceMinor: 2_490_00 },
  { id: "brake-discs-front", name: { en: "Front brake discs", nb: "Bremseskiver foran" }, priceMinor: 4_190_00 },
  { id: "wiper-blades", name: { en: "Wiper blades", nb: "Viskerblader" }, priceMinor: 549_00 },
  { id: "battery", name: { en: "Battery", nb: "Batteri" }, priceMinor: 2_190_00 },
];

export const operationName = (id: string, lang: Lang) => OPERATIONS.find((item) => item.id === id)?.name[lang] ?? id;

/** What the mechanic saw during the inspection, and which job would fix it. */
export type Finding = { operation: string; note: Words };

/** Extra work on a work order: a draft until the customer has agreed. */
export type Extra = {
  id: string;
  operation: string;
  priceMinor: number;
  /** Why it is needed, as whoever proposed it wrote it. */
  reason: string;
  draftedBy: string;
  status: "draft" | "approved";
  approvedBy?: string;
};

export type WorkOrder = {
  id: string;
  time: string;
  customer: string;
  car: string;
  job: Words;
  priceMinor: number;
  status: "booked" | "cancelled";
  findings: Finding[];
  extras: Extra[];
};

export const seedOrders = (): WorkOrder[] => [
  {
    id: "W-101",
    time: "08:00",
    customer: "Marit Lund",
    car: "Toyota Corolla 2019",
    job: { en: "60,000 km service", nb: "Service 60 000 km" },
    priceMinor: 4_890_00,
    status: "booked",
    findings: [
      {
        operation: "brake-pads-front",
        note: {
          en: "2 mm left on the front pads; the limit is 3 mm.",
          nb: "2 mm igjen på klossene foran; grensen er 3 mm.",
        },
      },
      {
        operation: "wiper-blades",
        note: { en: "The blade on the driver's side is torn.", nb: "Bladet på førersiden er revnet." },
      },
    ],
    extras: [],
  },
  {
    id: "W-102",
    time: "10:30",
    customer: "Per Haugen",
    car: "Volkswagen Golf 2016",
    job: { en: "Wheel change", nb: "Hjulskift" },
    priceMinor: 690_00,
    status: "booked",
    findings: [{ operation: "battery", note: { en: "Fails the load test.", nb: "Består ikke belastningstesten." } }],
    extras: [],
  },
  {
    id: "W-103",
    time: "13:00",
    customer: "Ingrid Moe",
    car: "Volvo V60 2021",
    job: { en: "Air conditioning service", nb: "Service på klimaanlegg" },
    priceMinor: 1_790_00,
    status: "booked",
    findings: [],
    extras: [],
  },
];

/** What the customer pays: the booked job and the extra work they agreed to. Drafts are not in it. */
export const totalMinor = (order: WorkOrder) =>
  order.priceMinor +
  order.extras.reduce((sum, extra) => (extra.status === "approved" ? sum + extra.priceMinor : sum), 0);
