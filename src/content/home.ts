import type { LucideIcon } from "lucide-react";
import {
  Building2,
  ClipboardCheck,
  ClipboardList,
  Droplets,
  FileSpreadsheet,
  FileText,
  Bug,
  CalendarCheck,
  Flower2,
  HardHat,
  Leaf,
  Search,
  Sprout,
  Trees,
  Users,
  Waves,
  Wrench,
} from "lucide-react";

/** Text for the home page sections. Edit freely. */

export const hero = {
  eyebrow: "Landscape Engineering · Egypt & Saudi Arabia",
  title: "Landscapes engineered to thrive — built, irrigated and maintained.",
  description:
    "Two decades delivering landscape construction, softscape and irrigation for resorts, hotels and developments — from first planting plan to long-term maintenance.",
  stats: [
    { value: "20+", label: "Years of experience" },
    { value: "2", label: "Countries · Egypt & KSA" },
    { value: "360°", label: "Build · Irrigate · Maintain" },
  ],
};

export const about = {
  eyebrow: "About me",
  title: "Field-proven landscape engineering for demanding sites.",
  paragraphs: [
    "I am a landscape engineer with more than 20 years of hands-on experience across Egypt and the Kingdom of Saudi Arabia, working with contractors, consultants and hospitality operators.",
    "My work covers the full life of a landscape: construction and planting, irrigation networks, and the maintenance programmes that keep resort and hotel grounds at guest-ready standard every day of the year.",
    "I combine site leadership with planning discipline — BOQs, cost control, maintenance schedules and clear reporting — so owners always know where their project stands.",
  ],
  highlights: [
    "Resort & hotel landscape execution and maintenance",
    "Irrigation network design follow-up, operation and audits",
    "Team leadership for large maintenance crews",
    "BOQ preparation, cost estimation and reporting",
  ],
};

export type Service = { icon: LucideIcon; title: string; description: string };

export const services: Service[] = [
  {
    icon: HardHat,
    title: "Landscape Construction",
    description:
      "Execution of hardscape interfaces, soil preparation, grading and full planting packages — coordinated with main contractors and consultants.",
  },
  {
    icon: Leaf,
    title: "Softscape Maintenance",
    description:
      "Scheduled maintenance programmes for lawns, trees, palms and shrubs that keep grounds healthy and presentation-ready all year.",
  },
  {
    icon: Droplets,
    title: "Irrigation Networks",
    description:
      "Installation, operation and troubleshooting of drip and sprinkler systems, controllers and pump stations, with water efficiency in mind.",
  },
  {
    icon: Flower2,
    title: "Planting Design & Implementation",
    description:
      "Plant selection suited to climate, salinity and water budget, and careful implementation on site from nursery to final position.",
  },
  {
    icon: ClipboardList,
    title: "Landscape Project Management",
    description:
      "Planning, programming, subcontractor coordination, quality control and handover — keeping scope, time and budget on track.",
  },
  {
    icon: FileSpreadsheet,
    title: "BOQ Preparation & Cost Estimation",
    description:
      "Accurate quantity take-offs, bills of quantities and cost estimates for softscape and irrigation works, tenders and variations.",
  },
];

export type Expertise = { icon: LucideIcon; title: string; description: string; level: number };

/** `level` is a 0–100 value used for the bar. Adjust to your own judgement. */
export const expertise: Expertise[] = [
  {
    icon: Waves,
    title: "Irrigation Network Management",
    description: "Scheduling, pressure & coverage checks, controller programming, leak and fault repair.",
    level: 95,
  },
  {
    icon: Sprout,
    title: "Plant Maintenance Programs",
    description: "Seasonal plans for pruning, mowing, mulching, replanting and turf care.",
    level: 95,
  },
  {
    icon: Bug,
    title: "Fertilization & Pest Control",
    description: "Soil and leaf nutrition programmes and integrated pest & disease management.",
    level: 90,
  },
  {
    icon: FileSpreadsheet,
    title: "BOQ & Cost Analysis",
    description: "Take-offs, rate analysis, budgets and value-engineering options.",
    level: 88,
  },
  {
    icon: Users,
    title: "Team Management",
    description: "Leading supervisors, technicians and labour crews with clear daily targets.",
    level: 92,
  },
  {
    icon: CalendarCheck,
    title: "Maintenance Planning & Reporting",
    description: "Daily, weekly and monthly reports with KPIs, photos and action items.",
    level: 93,
  },
];

export type ProcessStep = { icon: LucideIcon; title: string; description: string };

export const processSteps: ProcessStep[] = [
  {
    icon: Search,
    title: "Planning",
    description: "Site survey, scope review, BOQ, resources and a realistic programme.",
  },
  {
    icon: Wrench,
    title: "Execution",
    description: "Soil works, planting and irrigation installed to specification and schedule.",
  },
  {
    icon: ClipboardCheck,
    title: "Inspection",
    description: "Quality checks, irrigation testing and snag lists closed before handover.",
  },
  {
    icon: Trees,
    title: "Maintenance",
    description: "Ongoing care programmes that protect the investment and the guest experience.",
  },
  {
    icon: FileText,
    title: "Reporting",
    description: "Clear reports with progress, KPIs, photos and recommendations for the owner.",
  },
];

export const sectors = [
  { icon: Building2, label: "Resorts & Hotels" },
  { icon: HardHat, label: "Contractors" },
  { icon: ClipboardList, label: "Consultants" },
  { icon: Trees, label: "Developers" },
];
