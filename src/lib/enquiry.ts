/** Event & outside-catering enquiry: validation shared by the form and the server. */
export const EVENT_TYPES = [
  "Birthday celebration", "Baby shower", "Bridal shower", "Corporate meeting", "Corporate function",
  "Office meeting", "Private party", "Family celebration", "Anniversary", "Group dining", "Other",
] as const;

export const WHERE = ["At Opal Coffee", "Outside catering (at my venue)"] as const;

export type EnquiryInput = {
  where: string;
  name: string;
  phone: string;
  email: string;
  eventType: string;
  date: string;
  location: string;
  guests: string;
  requirements: string;
  message: string;
};
export type EnquiryErrors = Partial<Record<keyof EnquiryInput, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^\+?[\d\s()-]{9,16}$/;

export const isCatering = (where: string) => where === WHERE[1];

export function validateEnquiry(v: EnquiryInput, today: string): EnquiryErrors {
  const e: EnquiryErrors = {};
  if (!WHERE.includes(v.where as (typeof WHERE)[number])) e.where = "Choose where the event will be.";
  if (v.name.trim().length < 2) e.name = "Please tell us your full name.";
  else if (v.name.length > 80) e.name = "Please keep your name under 80 characters.";
  if (!PHONE.test(v.phone.trim())) e.phone = "Enter a phone number we can call, e.g. 0712 345 678.";
  if (v.email.trim() && !EMAIL.test(v.email.trim())) e.email = "That email doesn't look right (or leave it empty).";
  if (!EVENT_TYPES.includes(v.eventType as (typeof EVENT_TYPES)[number])) e.eventType = "Choose the type of event.";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(v.date)) e.date = "Choose the event date.";
  else if (v.date < today) e.date = "The event date can't be in the past.";
  if (isCatering(v.where) && v.location.trim().length < 3) e.location = "Where should we bring the food?";
  const g = Number(v.guests);
  if (!Number.isInteger(g) || g < 1) e.guests = "Roughly how many guests? (a number)";
  else if (g > 5000) e.guests = "Please enter a realistic number of guests.";
  if (v.requirements.length > 1500) e.requirements = "Please keep this under 1,500 characters.";
  if (v.message.length > 1500) e.message = "Please keep this under 1,500 characters.";
  return e;
}

export function enquiryText(v: EnquiryInput) {
  const lines = [
    `Hello Opal Coffee, I'd like to enquire about ${isCatering(v.where) ? "outside catering" : "an event at Opal"}.`,
    "",
    `Name: ${v.name}`,
    `Phone: ${v.phone}`,
    ...(v.email ? [`Email: ${v.email}`] : []),
    `Event: ${v.eventType}`,
    `Date: ${v.date}`,
    `Location: ${isCatering(v.where) ? v.location : "At Opal Coffee"}`,
    `Guests: ${v.guests}`,
    ...(v.requirements.trim() ? [`Requirements: ${v.requirements.trim()}`] : []),
    ...(v.message.trim() ? [`Message: ${v.message.trim()}`] : []),
  ];
  return lines.join("\n");
}
