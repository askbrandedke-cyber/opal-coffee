/**
 * Unified enquiry model for every service. Shared by the form (client) and
 * /api/enquiry (server) so both validate exactly the same way.
 * Times are Africa/Nairobi (UTC+3, no daylight saving).
 */
export const SERVICES = {
  catering: { label: "Outside catering", short: "Catering" },
  birthday: { label: "Birthday celebration", short: "Birthday" },
  "baby-shower": { label: "Baby shower", short: "Baby shower" },
  event: { label: "Event or special occasion", short: "Event" },
  cake: { label: "Customised cake", short: "Custom cake" },
  meeting: { label: "Business meeting", short: "Meeting" },
} as const;
export type Service = keyof typeof SERVICES;
export const SERVICE_IDS = Object.keys(SERVICES) as Service[];
export const isService = (s: string): s is Service => s in SERVICES;

export const OCCASIONS = ["Graduation", "Family gathering", "Anniversary", "Private celebration", "Corporate gathering", "Networking event", "Other"] as const;
export const CAKE_OCCASIONS = ["Birthday", "Baby shower", "Anniversary", "Graduation", "Wedding / engagement", "Corporate", "Other"] as const;

export const CAKE_NOTICE_HOURS = 24;
export const CAKE_NOTICE_ERROR = "Customised cakes require at least 24 hours' advance notice. Please select a later collection time.";
export const OPEN_MIN = 6 * 60;
export const CLOSE_MIN = 22 * 60;

export type EnquiryInput = {
  service: string;
  name: string;
  phone: string;
  email: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM (cake collection, meeting)
  location: string;
  guests: string;
  occasion: string;
  requirements: string; // catering requirements / cake requirements (birthday)
  requests: string; // special requests
  flavour: string;
  theme: string;
  cakeMessage: string;
  message: string; // additional information / instructions
};
export type EnquiryErrors = Partial<Record<keyof EnquiryInput | "photo", string>>;

export const emptyEnquiry = (service: Service): EnquiryInput => ({
  service, name: "", phone: "", email: "", date: "", time: "", location: "", guests: "", occasion: "",
  requirements: "", requests: "", flavour: "", theme: "", cakeMessage: "", message: "",
});

/** Which fields each service asks for (progressive disclosure). */
export const FIELDS: Record<Service, (keyof EnquiryInput)[]> = {
  catering: ["date", "location", "guests", "requirements", "message"],
  birthday: ["date", "guests", "requirements", "requests", "message"],
  "baby-shower": ["date", "guests", "requests", "message"],
  event: ["occasion", "date", "guests", "requests", "message"],
  cake: ["date", "time", "occasion", "flavour", "guests", "theme", "cakeMessage", "message"],
  meeting: ["date", "time", "guests", "message"],
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^\+?[\d\s()-]{9,16}$/;

/** Milliseconds since epoch for a Nairobi local date + time. */
export const nairobiInstant = (date: string, time: string) => Date.parse(`${date}T${time}:00+03:00`);
export const nairobiToday = (now = Date.now()) => new Date(now + 3 * 3600_000).toISOString().slice(0, 10);

export function validateEnquiry(v: EnquiryInput, now = Date.now()): EnquiryErrors {
  const e: EnquiryErrors = {};
  if (!isService(v.service)) return { service: "Choose what you're enquiring about." };
  const f = FIELDS[v.service];
  const today = nairobiToday(now);

  if (v.name.trim().length < 2) e.name = "Please tell us your name.";
  else if (v.name.length > 80) e.name = "Please keep your name under 80 characters.";
  if (!PHONE.test(v.phone.trim())) e.phone = "Enter a phone number we can call, e.g. 0712 345 678.";
  if (v.email.trim() && !EMAIL.test(v.email.trim())) e.email = "That email doesn't look right (or leave it empty).";

  if (!/^\d{4}-\d{2}-\d{2}$/.test(v.date)) e.date = v.service === "cake" ? "Choose the collection or event date." : "Choose the date.";
  else if (v.date < today) e.date = "The date can't be in the past.";

  if (f.includes("time")) {
    if (!/^\d{2}:\d{2}$/.test(v.time)) e.time = v.service === "cake" ? "Choose a collection time." : "Choose a time.";
    else {
      const mins = Number(v.time.slice(0, 2)) * 60 + Number(v.time.slice(3));
      if (mins < OPEN_MIN || mins >= CLOSE_MIN) e.time = "Please choose a time between 6:00 AM and 10:00 PM, when we're open.";
      else if (!e.date) {
        const at = nairobiInstant(v.date, v.time);
        if (v.service === "cake" && at - now < CAKE_NOTICE_HOURS * 3600_000) e.time = CAKE_NOTICE_ERROR;
        else if (at < now) e.time = "That time has already passed.";
      }
    }
  }
  if (f.includes("location") && v.location.trim().length < 3) e.location = "Where is the event? (venue, area)";
  if (f.includes("occasion") && !v.occasion) e.occasion = v.service === "cake" ? "What's the occasion?" : "Choose the type of occasion.";
  if (f.includes("guests")) {
    const g = Number(v.guests);
    const what = v.service === "cake" ? "servings" : v.service === "meeting" ? "people" : "guests";
    if (!Number.isInteger(g) || g < 1) e.guests = `Roughly how many ${what}? (a number)`;
    else if (g > 5000) e.guests = `Please enter a realistic number of ${what}.`;
  }
  for (const k of ["requirements", "requests", "theme", "message"] as const) if (v[k].length > 1500) e[k] = "Please keep this under 1,500 characters.";
  if (v.cakeMessage.length > 120) e.cakeMessage = "Cake messages are best under 120 characters.";
  if (v.flavour.length > 120) e.flavour = "Please keep this short.";
  return e;
}

export const FIELD_LABEL = (service: Service): Record<keyof EnquiryInput, string> => ({
  service: "Enquiry", name: "Name", phone: "Phone", email: "Email",
  date: service === "cake" ? "Collection / event date" : "Date",
  time: service === "cake" ? "Collection time" : "Time",
  location: "Event location",
  guests: service === "cake" ? "Estimated servings" : service === "meeting" ? "Number of people" : "Estimated guests",
  occasion: service === "cake" ? "Occasion" : "Type of occasion",
  requirements: service === "birthday" ? "Cake requirements" : "Catering requirements",
  requests: "Special requests", flavour: "Preferred cake flavour", theme: "Design or theme",
  cakeMessage: "Message on the cake", message: service === "cake" ? "Additional instructions" : "Additional information",
});

/** Rows for the email and the WhatsApp fallback (only fields that apply). */
export function enquiryRows(v: EnquiryInput): [string, string][] {
  if (!isService(v.service)) return [];
  const L = FIELD_LABEL(v.service);
  const rows: [string, string][] = [["Enquiry", SERVICES[v.service].label], ["Name", v.name], ["Phone", v.phone]];
  if (v.email.trim()) rows.push(["Email", v.email]);
  for (const k of FIELDS[v.service]) if (v[k].trim()) rows.push([L[k], v[k].trim()]);
  return rows;
}

const OPENERS: Record<Service, string> = {
  catering: "Hello Opal Coffee, I would like to enquire about outside catering for an upcoming event.",
  birthday: "Hello Opal Coffee, I would like to enquire about celebrating a birthday at your venue.",
  "baby-shower": "Hello Opal Coffee, I would like to enquire about hosting a baby shower at your venue.",
  event: "Hello Opal Coffee, I would like to enquire about hosting a celebration at your venue.",
  cake: "Hello Opal Coffee, I would like to order a customised celebration cake.",
  meeting: "Hello Opal Coffee, I would like to plan a meeting at Opal Coffee.",
};
export const serviceOpener = (s: Service) => OPENERS[s];

export function enquiryText(v: EnquiryInput) {
  if (!isService(v.service)) return "";
  return [OPENERS[v.service], "", ...enquiryRows(v).slice(1).map(([k, val]) => `${k}: ${val}`), "", "Please confirm availability and arrangements. Thank you!"].join("\n");
}

/** Photo upload limits (cake inspiration). */
export const PHOTO_MAX_BYTES = 3 * 1024 * 1024;
export const PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp"];
