export const BRAND = {
  name: "INVOLTRIX",
  suffix: "TECHNOLOGY",
  fullName: "Involtrix Technology",
  tagline: "Precision Hardware Engineering. From Silicon Concept to Production.",
  email: "involtrixtechnology@gmail.com",
  phones: ["9486310312", "8825632501"] as const,
  phone: "9486310312",
  location: "Chennai, Tamilnadu",
  hours: "Mon – Sat · 09:00 – 19:00 IST",
} as const;

export const SERVICE_OPTIONS = [
  "PCB Design & Layout",
  "Embedded Systems & Firmware",
  "IoT Product Engineering",
  "Industrial Enclosure & CAD",
  "Prototyping & Bring-Up",
  "DFM, Compliance & Manufacturing",
  "Hardware Audit & Consulting",
  "Website Development",
  "Full-Stack Development",
  "Mobile Application Development",
  "E-Commerce Solutions",
  "Custom Software Development",
  "UI/UX Design",
] as const;

export const BUDGET_OPTIONS = [
  "Under $5,000",
  "$5,000 – $15,000",
  "$15,000 – $50,000",
  "$50,000 – $150,000",
  "$150,000+",
  "To Be Discussed",
] as const;

export const TIMELINE_OPTIONS = [
  "Urgent (2–4 weeks)",
  "Short-term (1–3 months)",
  "Standard (3–6 months)",
  "Long-term Roadmap (6+ months)",
  "Exploratory",
] as const;

export const ENQUIRY_STATUSES = [
  "new",
  "in_review",
  "quoted",
  "resolved",
  "archived",
] as const;

export const ENQUIRY_PRIORITIES = [
  "low",
  "normal",
  "high",
  "urgent",
] as const;

export type EnquiryStatus = (typeof ENQUIRY_STATUSES)[number];
export type EnquiryPriority = (typeof ENQUIRY_PRIORITIES)[number];

export const STATUS_META: Record<
  EnquiryStatus,
  { label: string; bg: string; text: string; dot: string; border: string }
> = {
  new: {
    label: "New",
    bg: "bg-cyan-50",
    text: "text-sky-700",
    dot: "bg-[#00AFFF]",
    border: "border-cyan-200",
  },
  in_review: {
    label: "In Review",
    bg: "bg-blue-50",
    text: "text-blue-700",
    dot: "bg-[#0264E2]",
    border: "border-blue-200",
  },
  quoted: {
    label: "Quoted",
    bg: "bg-indigo-50",
    text: "text-indigo-700",
    dot: "bg-[#4F46E5]",
    border: "border-indigo-200",
  },
  resolved: {
    label: "Resolved",
    bg: "bg-violet-50",
    text: "text-violet-700",
    dot: "bg-[#662CF9]",
    border: "border-violet-200",
  },
  archived: {
    label: "Archived",
    bg: "bg-slate-100",
    text: "text-slate-600",
    dot: "bg-slate-400",
    border: "border-slate-200",
  },
};

export const PRIORITY_META: Record<
  EnquiryPriority,
  { label: string; bg: string; text: string; border: string }
> = {
  low: {
    label: "Low",
    bg: "bg-slate-50",
    text: "text-slate-600",
    border: "border-slate-200",
  },
  normal: {
    label: "Normal",
    bg: "bg-sky-50",
    text: "text-sky-700",
    border: "border-sky-200",
  },
  high: {
    label: "High",
    bg: "bg-indigo-50",
    text: "text-indigo-700",
    border: "border-indigo-200",
  },
  urgent: {
    label: "Urgent",
    bg: "bg-purple-50",
    text: "text-[#7905C2]",
    border: "border-purple-300",
  },
};
