import {
  Activity,
  Ambulance,
  Brain,
  HeartPulse,
  Microscope,
  ShieldCheck,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import contentOverrides from "@/data/content-overrides.json";
import type { Locale } from "@/lib/locales";

type LocalizedText = Record<Locale, string>;

export type IconName =
  | "Activity"
  | "Ambulance"
  | "Brain"
  | "HeartPulse"
  | "Microscope"
  | "ShieldCheck";

export type HospitalMeta = {
  name: string;
  shortName: string;
  whatsappNumber: string;
  phone: string;
  emergencyPhone: string;
  email: string;
  address: LocalizedText;
  location: LocalizedText;
  tagline: LocalizedText;
  hours: LocalizedText;
  mapEmbed: string;
  socialLinks: {
    facebook: string;
    instagram: string;
    linkedin: string;
  };
};

export type Department = {
  slug: string;
  icon: LucideIcon;
  image: string;
  title: LocalizedText;
  summary: LocalizedText;
  detail: LocalizedText;
  highlights: Record<Locale, string[]>;
};

export type Doctor = {
  slug: string;
  name: string;
  title: LocalizedText;
  departmentSlug: string;
  image: string;
  languages: string[];
  experience: string;
  expertise: Record<Locale, string[]>;
  biography: LocalizedText;
};

export type Service = {
  slug: string;
  title: LocalizedText;
  summary: LocalizedText;
  points: Record<Locale, string[]>;
};

export type BlogPost = {
  slug: string;
  category: LocalizedText;
  title: LocalizedText;
  excerpt: LocalizedText;
  content: Record<Locale, string[]>;
  date: string;
  readTime: LocalizedText;
  image: string;
};

export type CareerOpening = {
  slug: string;
  title: LocalizedText;
  location: LocalizedText;
  type: LocalizedText;
  summary: LocalizedText;
  requirements: Record<Locale, string[]>;
};

export type FaqItem = {
  question: LocalizedText;
  answer: LocalizedText;
};

export type Testimonial = {
  name: string;
  role: LocalizedText;
  quote: LocalizedText;
};

export type DepartmentSeed = Omit<Department, "icon"> & {
  iconName: IconName;
};

export type AdminContent = {
  hospitalMeta: HospitalMeta;
  departments: DepartmentSeed[];
  doctors: Doctor[];
  services: Service[];
  insurancePartners: string[];
  blogPosts: BlogPost[];
  careerOpenings: CareerOpening[];
  faqs: FaqItem[];
  testimonials: Testimonial[];
};

export const departmentIconOptions: IconName[] = [
  "HeartPulse",
  "Brain",
  "Ambulance",
  "Microscope",
  "Activity",
  "ShieldCheck",
];

const departmentIcons: Record<IconName, LucideIcon> = {
  Activity,
  Ambulance,
  Brain,
  HeartPulse,
  Microscope,
  ShieldCheck,
};

function mapDepartment(seed: DepartmentSeed): Department {
  return {
    ...seed,
    icon: departmentIcons[seed.iconName] ?? HeartPulse,
  };
}

const defaultHospitalMeta: HospitalMeta = {
  name: "Zain General And Surgical Hospital Battagram",
  shortName: "ZGSH Battagram",
  whatsappNumber: "923329094718",
  phone: "0332-9094718",
  emergencyPhone: "0332-9094718",
  email: "",
  address: {
    en: "Near Tablighi Markaz Battagram",
    ur: "نزد تبلیغی مرکز، بٹگرام",
  },
  location: {
    en: "Battagram, Khyber Pakhtunkhwa",
    ur: "بٹگرام، خیبر پختونخوا",
  },
  tagline: {
    en: "General medicine, surgical care, diagnostics, and urgent patient support.",
    ur: "جنرل میڈیسن، سرجیکل کیئر، ڈائگناسٹکس اور فوری مریض سپورٹ۔",
  },
  hours: {
    en: "Open daily. Emergency support available around the clock.",
    ur: "روزانہ کھلا۔ ہنگامی مدد چوبیس گھنٹے دستیاب۔",
  },
  mapEmbed:
    "https://www.google.com/maps?q=Near%20Tablighi%20Markaz%20Battagram&output=embed",
  socialLinks: {
    facebook: "",
    instagram: "",
    linkedin: "",
  },
};

const defaultDepartments: DepartmentSeed[] = [
  {
    slug: "cardiology",
    iconName: "HeartPulse",
    image:
      "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1200&q=80",
    title: { en: "Cardiology", ur: "امراض قلب" },
    summary: {
      en: "Round-the-clock cardiac care with imaging, intervention, and rehabilitation under one roof.",
      ur: "دل کے مریضوں کے لیے چوبیس گھنٹے نگہداشت، امیجنگ، انٹروینشن اور بحالی کی خدمات ایک ہی جگہ۔",
    },
    detail: {
      en: "Our cardiology unit combines rapid emergency triage, advanced diagnostics, cath-lab capability, and long-term heart wellness programs for preventive and interventional care.",
      ur: "ہمارا کارڈیالوجی یونٹ فوری ایمرجنسی سہولت، جدید تشخیصی نظام، کیتھ لیب اور طویل مدتی دل کی صحت کے پروگرام فراہم کرتا ہے۔",
    },
    highlights: {
      en: [
        "24/7 chest pain response",
        "Echo, stress test, and angiography",
        "Cardiac rehabilitation clinic",
      ],
      ur: [
        "24/7 چیسٹ پین رسپانس",
        "ایکو، اسٹریس ٹیسٹ اور اینجیوگرافی",
        "کارڈیک بحالی کلینک",
      ],
    },
  },
  {
    slug: "neurology",
    iconName: "Brain",
    image:
      "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=1200&q=80",
    title: { en: "Neurology", ur: "نیورولوجی" },
    summary: {
      en: "Comprehensive brain and spine care for stroke, epilepsy, headaches, and neuro-rehabilitation.",
      ur: "فالج، مرگی، سر درد اور نیورو ری ہیبلیٹیشن کے لیے دماغ اور ریڑھ کی ہڈی کی مکمل نگہداشت۔",
    },
    detail: {
      en: "Zain Hospital offers specialist-led evaluation for acute and chronic neurological conditions with dedicated imaging access, inpatient monitoring, and rehabilitation planning.",
      ur: "زین ہسپتال میں شدید اور دائمی اعصابی بیماریوں کے لیے ماہرین کی رہنمائی میں تشخیص، امیجنگ سہولت، مانیٹرنگ اور بحالی کی منصوبہ بندی موجود ہے۔",
    },
    highlights: {
      en: [
        "Stroke fast-track",
        "EEG and neurodiagnostics",
        "Long-term rehabilitation plans",
      ],
      ur: ["اسٹروک فاسٹ ٹریک", "EEG اور نیورو ڈائگناسٹکس", "طویل مدتی بحالی کے منصوبے"],
    },
  },
  {
    slug: "emergency",
    iconName: "Ambulance",
    image:
      "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=1200&q=80",
    title: { en: "Emergency & Trauma", ur: "ایمرجنسی اور ٹراما" },
    summary: {
      en: "High-acuity emergency care with rapid triage, trauma stabilization, and intensive coordination.",
      ur: "تیز رفتار ٹرائیج، ٹراما اسٹیبلائزیشن اور مربوط نگہداشت کے ساتھ ہنگامی خدمات۔",
    },
    detail: {
      en: "Our emergency team is prepared for critical illness, trauma, cardiac events, and urgent pediatric cases with 24/7 physician coverage and direct ICU escalation.",
      ur: "ہماری ایمرجنسی ٹیم شدید بیماری، ٹراما، دل کے دورے اور فوری بچوں کے کیسز کے لیے 24/7 ڈاکٹرز کی دستیابی اور ICU اسکیلیشن فراہم کرتی ہے۔",
    },
    highlights: {
      en: [
        "Dedicated trauma bays",
        "Critical care escalation",
        "Ambulance dispatch coordination",
      ],
      ur: ["الگ ٹراما بے", "کریٹیکل کیئر اسکیلیشن", "ایمبولینس ڈسپیچ کوآرڈینیشن"],
    },
  },
  {
    slug: "diagnostics",
    iconName: "Microscope",
    image:
      "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=1200&q=80",
    title: { en: "Diagnostics", ur: "تشخیصی خدمات" },
    summary: {
      en: "Precision imaging and laboratory services to support fast, confident clinical decisions.",
      ur: "درست امیجنگ اور لیبارٹری خدمات تاکہ ڈاکٹر فوری اور پراعتماد فیصلے کر سکیں۔",
    },
    detail: {
      en: "Advanced radiology, pathology, and screening services support outpatient and inpatient care with quick turnaround and quality-controlled reporting.",
      ur: "جدید ریڈیالوجی، پیتھالوجی اور اسکریننگ سروسز تیز رفتار رپورٹنگ اور معیار پر مبنی نتائج فراہم کرتی ہیں۔",
    },
    highlights: {
      en: [
        "MRI, CT, ultrasound, and X-ray",
        "Accredited lab workflows",
        "Same-day reporting for priority cases",
      ],
      ur: [
        "MRI، CT، الٹراساؤنڈ اور ایکس رے",
        "اکریڈیٹڈ لیب ورک فلو",
        "اہم کیسز کے لیے اسی دن رپورٹنگ",
      ],
    },
  },
  {
    slug: "critical-care",
    iconName: "Activity",
    image:
      "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1200&q=80",
    title: { en: "Critical Care", ur: "کریٹیکل کیئر" },
    summary: {
      en: "ICU-level monitoring with multidisciplinary support for unstable or high-risk patients.",
      ur: "غیر مستحکم یا زیادہ خطرے والے مریضوں کے لیے ICU سطح کی مانیٹرنگ اور کثیر شعبہ جاتی تعاون۔",
    },
    detail: {
      en: "The ICU combines specialist oversight, infection control, ventilator support, and step-down planning to manage medically complex admissions safely.",
      ur: "ICU میں ماہرین کی نگرانی، انفیکشن کنٹرول، وینٹی لیٹر سپورٹ اور اسٹیپ ڈاؤن پلاننگ موجود ہے تاکہ پیچیدہ مریضوں کی محفوظ نگہداشت ہو۔",
    },
    highlights: {
      en: [
        "Specialist intensivist support",
        "Ventilator-ready ICU suites",
        "Family communication protocols",
      ],
      ur: [
        "اسپیشلسٹ انٹینسوِسٹ سپورٹ",
        "وینٹی لیٹر کے لیے تیار ICU سوئٹس",
        "فیملی کمیونیکیشن پروٹوکول",
      ],
    },
  },
  {
    slug: "preventive-care",
    iconName: "ShieldCheck",
    image:
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=80",
    title: { en: "Preventive Care", ur: "احتیاطی نگہداشت" },
    summary: {
      en: "Executive checkups, vaccination pathways, and chronic disease screening programs.",
      ur: "ایگزیکٹو چیک اپ، ویکسینیشن پروگرام اور دائمی بیماریوں کی اسکریننگ۔",
    },
    detail: {
      en: "Designed for early detection and long-term health planning, our preventive programs connect diagnostics, specialists, and wellness counseling in one journey.",
      ur: "ابتدائی تشخیص اور طویل مدتی صحت کی منصوبہ بندی کے لیے ہمارے پروگرام تشخیص، ماہرین اور ویلنس کونسلنگ کو ایک سفر میں جوڑتے ہیں۔",
    },
    highlights: {
      en: [
        "Corporate and executive checkups",
        "Vaccination scheduling",
        "Lifestyle counseling",
      ],
      ur: [
        "کارپوریٹ اور ایگزیکٹو چیک اپ",
        "ویکسینیشن شیڈولنگ",
        "لائف اسٹائل کونسلنگ",
      ],
    },
  },
];

const defaultDoctors: Doctor[] = [
  {
    slug: "dr-ayesha-khan",
    name: "Dr. Ayesha Khan",
    title: { en: "Consultant Cardiologist", ur: "کنسلٹنٹ کارڈیالوجسٹ" },
    departmentSlug: "cardiology",
    image:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=900&q=80",
    languages: ["English", "Urdu", "Punjabi"],
    experience: "14+ years",
    expertise: {
      en: [
        "Interventional cardiology",
        "Heart failure management",
        "Women's cardiac health",
      ],
      ur: [
        "انٹروینشنل کارڈیالوجی",
        "ہارٹ فیلئر مینجمنٹ",
        "خواتین کی قلبی صحت",
      ],
    },
    biography: {
      en: "Dr. Khan leads patient-centered cardiac care with a focus on rapid diagnostics, minimally invasive procedures, and long-term prevention planning.",
      ur: "ڈاکٹر خان مریض مرکوز دل کی نگہداشت فراہم کرتی ہیں جس میں فوری تشخیص، کم سے کم مداخلت اور طویل مدتی احتیاطی منصوبہ بندی شامل ہے۔",
    },
  },
  {
    slug: "dr-faraz-ahmed",
    name: "Dr. Faraz Ahmed",
    title: { en: "Consultant Neurologist", ur: "کنسلٹنٹ نیورولوجسٹ" },
    departmentSlug: "neurology",
    image:
      "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=900&q=80",
    languages: ["English", "Urdu"],
    experience: "12+ years",
    expertise: {
      en: ["Stroke response", "Epilepsy care", "Headache and migraine clinics"],
      ur: ["اسٹروک رسپانس", "مرگی کی نگہداشت", "سر درد اور مائگرین کلینکس"],
    },
    biography: {
      en: "Dr. Ahmed specializes in fast neurological assessment and long-term management plans for patients recovering from acute and chronic conditions.",
      ur: "ڈاکٹر احمد فوری اعصابی تشخیص اور شدید و دائمی بیماریوں کے بعد طویل مدتی نگہداشت میں مہارت رکھتے ہیں۔",
    },
  },
  {
    slug: "dr-sana-rahim",
    name: "Dr. Sana Rahim",
    title: {
      en: "Emergency Medicine Specialist",
      ur: "ایمرجنسی میڈیسن اسپیشلسٹ",
    },
    departmentSlug: "emergency",
    image:
      "https://images.unsplash.com/photo-1594824475317-d2bba4ea3cc4?auto=format&fit=crop&w=900&q=80",
    languages: ["English", "Urdu", "Arabic"],
    experience: "10+ years",
    expertise: {
      en: ["Trauma stabilization", "Critical triage", "Acute medical response"],
      ur: ["ٹراما اسٹیبلائزیشن", "کریٹیکل ٹرائیج", "فوری میڈیکل رسپانس"],
    },
    biography: {
      en: "Dr. Rahim coordinates rapid emergency care pathways, helping patients move quickly from triage to definitive treatment.",
      ur: "ڈاکٹر رحیم فوری ایمرجنسی کیئر راستوں کو مربوط کرتی ہیں تاکہ مریض ٹرائیج سے علاج تک تیزی سے پہنچ سکیں۔",
    },
  },
  {
    slug: "dr-hamza-malik",
    name: "Dr. Hamza Malik",
    title: { en: "Consultant Intensivist", ur: "کنسلٹنٹ انٹینسوِسٹ" },
    departmentSlug: "critical-care",
    image:
      "https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=900&q=80",
    languages: ["English", "Urdu"],
    experience: "16+ years",
    expertise: {
      en: ["ICU medicine", "Ventilator management", "Complex family counseling"],
      ur: ["ICU میڈیسن", "وینٹی لیٹر مینجمنٹ", "پیچیدہ فیملی کونسلنگ"],
    },
    biography: {
      en: "Dr. Malik oversees high-risk admissions in the intensive care unit with a strong focus on coordinated, evidence-led treatment.",
      ur: "ڈاکٹر ملک انتہائی نگہداشت یونٹ میں زیادہ خطرے والے مریضوں کی مربوط اور شواہد پر مبنی نگہداشت کرتے ہیں۔",
    },
  },
];

const defaultServices: Service[] = [
  {
    slug: "inpatient-care",
    title: { en: "Inpatient Care", ur: "ان پیشنٹ کیئر" },
    summary: {
      en: "Private rooms, nursing supervision, consultant rounds, and family-centered inpatient support.",
      ur: "پرائیویٹ رومز، نرسنگ نگرانی، کنسلٹنٹ راؤنڈز اور فیملی مرکوز ان پیشنٹ سپورٹ۔",
    },
    points: {
      en: [
        "Single and deluxe rooms",
        "Medication administration safety",
        "Discharge coordination",
      ],
      ur: ["سنگل اور ڈیلکس رومز", "دواؤں کی محفوظ فراہمی", "ڈسچارج کوآرڈینیشن"],
    },
  },
  {
    slug: "surgical-services",
    title: { en: "Surgical Services", ur: "سرجیکل سروسز" },
    summary: {
      en: "Elective and emergency procedures supported by anesthesia, sterile OT suites, and recovery monitoring.",
      ur: "الیکٹو اور ایمرجنسی پروسیجرز، اینستھیزیا، اسٹرائل آپریشن تھیٹرز اور ریکوری مانیٹرنگ کے ساتھ۔",
    },
    points: {
      en: ["Pre-op assessments", "Post-op pain protocols", "Same-day surgery pathways"],
      ur: ["پری آپ اسیسمنٹ", "پوسٹ آپ درد کنٹرول پروٹوکول", "سیم ڈے سرجری راستے"],
    },
  },
  {
    slug: "executive-checkups",
    title: { en: "Executive Checkups", ur: "ایگزیکٹو چیک اپ" },
    summary: {
      en: "Preventive health packages designed for individuals, families, and corporate teams.",
      ur: "افراد، خاندانوں اور کارپوریٹ ٹیموں کے لیے احتیاطی صحت پیکجز۔",
    },
    points: {
      en: ["Same-day specialist review", "Custom package planning", "Digital summary reports"],
      ur: ["اسی دن اسپیشلسٹ ریویو", "کسٹم پیکج پلاننگ", "ڈیجیٹل سمری رپورٹس"],
    },
  },
  {
    slug: "international-patients",
    title: { en: "International Patients", ur: "بین الاقوامی مریض" },
    summary: {
      en: "Travel guidance, remote coordination, and multilingual assistance for cross-border care.",
      ur: "سفر رہنمائی، ریموٹ کوآرڈینیشن اور سرحد پار نگہداشت کے لیے کثیر لسانی مدد۔",
    },
    points: {
      en: ["Visa support letters", "Airport pickup coordination", "Dedicated relationship desk"],
      ur: ["ویزا سپورٹ لیٹر", "ایئرپورٹ پک اپ کوآرڈینیشن", "ریلیشن شپ ڈیسک"],
    },
  },
];

const rawOverrideContent = contentOverrides as Partial<AdminContent>;

export const hospitalMeta: HospitalMeta = {
  ...defaultHospitalMeta,
  ...rawOverrideContent.hospitalMeta,
  address: {
    ...defaultHospitalMeta.address,
    ...rawOverrideContent.hospitalMeta?.address,
  },
  location: {
    ...defaultHospitalMeta.location,
    ...rawOverrideContent.hospitalMeta?.location,
  },
  tagline: {
    ...defaultHospitalMeta.tagline,
    ...rawOverrideContent.hospitalMeta?.tagline,
  },
  hours: {
    ...defaultHospitalMeta.hours,
    ...rawOverrideContent.hospitalMeta?.hours,
  },
  socialLinks: {
    ...defaultHospitalMeta.socialLinks,
    ...rawOverrideContent.hospitalMeta?.socialLinks,
  },
};

export const departments: Department[] = (
  rawOverrideContent.departments?.length
    ? rawOverrideContent.departments
    : defaultDepartments
).map(mapDepartment);

export const doctors: Doctor[] = rawOverrideContent.doctors?.length
  ? rawOverrideContent.doctors
  : defaultDoctors;

export const services: Service[] = rawOverrideContent.services?.length
  ? rawOverrideContent.services
  : defaultServices;

const defaultInsurancePartners = [
  "State Life Insurance",
  "Jubilee Health",
  "EFU Life",
  "Adamjee Insurance",
  "Pak-Qatar Family Takaful",
  "Allied Health Network",
];

const defaultBlogPosts: BlogPost[] = [
  {
    slug: "warning-signs-of-heart-disease",
    category: { en: "Cardiac Wellness", ur: "قلبی صحت" },
    title: {
      en: "Seven warning signs that should trigger a heart checkup",
      ur: "سات علامات جن پر دل کا چیک اپ ضروری ہو جاتا ہے",
    },
    excerpt: {
      en: "A practical guide to chest discomfort, breathlessness, swelling, and fatigue that should not be ignored.",
      ur: "سینے کی تکلیف، سانس پھولنا، سوجن اور تھکاوٹ جیسی علامات کو نظر انداز نہ کرنے کے لیے رہنمائی۔",
    },
    content: {
      en: [
        "Shortness of breath, chest pressure, unusual fatigue, and sudden dizziness can be early warning signs that deserve a proper heart evaluation.",
        "A hospital checkup may include vital signs, ECG review, blood pressure monitoring, blood tests, and imaging depending on the symptoms and risk profile.",
        "Early diagnosis helps prevent complications and gives patients a clearer plan for medicines, lifestyle change, and specialist follow-up.",
      ],
      ur: [
        "سانس پھولنا، سینے پر دباؤ، غیر معمولی تھکاوٹ اور اچانک چکر آنا ایسی علامات ہو سکتی ہیں جن پر دل کا معائنہ ضروری ہو جاتا ہے۔",
        "ہسپتال میں چیک اپ کے دوران علامات اور مریض کی کیفیت کے مطابق ECG، بلڈ پریشر، خون کے ٹیسٹ اور امیجنگ کی جا سکتی ہے۔",
        "ابتدائی تشخیص پیچیدگیوں کو کم کرنے اور دواؤں، طرزِ زندگی میں تبدیلی اور اسپیشلسٹ فالو اپ کے واضح منصوبے میں مدد دیتی ہے۔",
      ],
    },
    date: "2026-03-18",
    readTime: { en: "5 min read", ur: "5 منٹ مطالعہ" },
    image:
      "https://images.unsplash.com/photo-1584516150909-c43483ee7935?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "stroke-response-minutes-matter",
    category: { en: "Neurology", ur: "نیورولوجی" },
    title: {
      en: "Stroke response: why the first few minutes matter",
      ur: "فالج کی صورت میں ابتدائی چند منٹ کیوں اہم ہوتے ہیں",
    },
    excerpt: {
      en: "Recognize the urgent symptoms and understand what immediate hospital treatment can change.",
      ur: "فوری علامات پہچانیے اور جانیے کہ بروقت ہسپتال پہنچنے سے کیا فرق پڑ سکتا ہے۔",
    },
    content: {
      en: [
        "Stroke care is time-sensitive. Sudden facial droop, arm weakness, slurred speech, or confusion should be treated as an emergency.",
        "Fast transport to the hospital allows the team to assess the cause quickly and begin the right treatment pathway without losing critical time.",
        "Families should avoid delay, keep the patient safe, and share the time symptoms started with the emergency team.",
      ],
      ur: [
        "فالج کی نگہداشت وقت کے ساتھ جڑی ہوتی ہے۔ چہرہ ٹیڑھا ہونا، بازو کمزور ہونا، زبان لڑکھڑانا یا الجھن فوراً ایمرجنسی کی علامت ہو سکتی ہے۔",
        "مریض کو جلد ہسپتال لانے سے طبی ٹیم وجہ کی فوری جانچ کر کے درست علاج شروع کر سکتی ہے۔",
        "خاندان کو دیر نہیں کرنی چاہیے، مریض کو محفوظ رکھنا چاہیے اور علامات شروع ہونے کا وقت ایمرجنسی ٹیم کو بتانا چاہیے۔",
      ],
    },
    date: "2026-02-07",
    readTime: { en: "4 min read", ur: "4 منٹ مطالعہ" },
    image:
      "https://images.unsplash.com/photo-1579165466741-7f35e4755660?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "executive-health-check-what-to-expect",
    category: { en: "Preventive Care", ur: "احتیاطی نگہداشت" },
    title: {
      en: "What to expect from an executive health screening visit",
      ur: "ایگزیکٹو ہیلتھ اسکریننگ میں آپ کیا توقع رکھ سکتے ہیں",
    },
    excerpt: {
      en: "A walkthrough of diagnostics, specialist consultations, and follow-up planning in one preventive visit.",
      ur: "ایک احتیاطی وزٹ میں تشخیص، اسپیشلسٹ مشورہ اور فالو اپ پلاننگ کی مکمل جھلک۔",
    },
    content: {
      en: [
        "Executive screenings help detect silent risks early through coordinated diagnostics, lab testing, and specialist review in one structured visit.",
        "Patients usually receive a summary of results, next-step advice, and referral recommendations where more detailed care is needed.",
        "These visits are especially useful for busy professionals, families with chronic disease risk, and preventive health planning.",
      ],
      ur: [
        "ایگزیکٹو اسکریننگ ایک منظم وزٹ میں ٹیسٹس، لیب اور اسپیشلسٹ معائنے کے ذریعے خاموش خطرات کی ابتدائی تشخیص میں مدد دیتی ہے۔",
        "مریض کو نتائج کا خلاصہ، اگلے مراحل کی رہنمائی اور ضرورت پڑنے پر مزید علاج کے مشورے دیے جاتے ہیں۔",
        "یہ وزٹس خاص طور پر مصروف افراد، دائمی بیماری کے خطرے والے خاندانوں اور احتیاطی صحت کی منصوبہ بندی کے لیے مفید ہیں۔",
      ],
    },
    date: "2026-01-25",
    readTime: { en: "6 min read", ur: "6 منٹ مطالعہ" },
    image:
      "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1200&q=80",
  },
];

const defaultCareerOpenings: CareerOpening[] = [
  {
    slug: "critical-care-nurse",
    title: { en: "Critical Care Nurse", ur: "کریٹیکل کیئر نرس" },
    location: { en: "Lahore Campus", ur: "لاہور کیمپس" },
    type: { en: "Full-time", ur: "فل ٹائم" },
    summary: {
      en: "Join our ICU team to deliver high-acuity bedside care, infection control discipline, and family communication support.",
      ur: "ہمارے ICU ٹیم کا حصہ بنیں اور شدید مریضوں کی نگہداشت، انفیکشن کنٹرول اور فیملی سپورٹ فراہم کریں۔",
    },
    requirements: {
      en: ["Valid nursing license", "ICU experience preferred", "Strong documentation discipline"],
      ur: ["درست نرسنگ لائسنس", "ICU تجربہ ترجیحی", "مضبوط ڈاکومنٹیشن ڈسپلن"],
    },
  },
  {
    slug: "patient-experience-executive",
    title: { en: "Patient Experience Executive", ur: "پیشنٹ ایکسپیرینس ایگزیکٹو" },
    location: { en: "Front Office", ur: "فرنٹ آفس" },
    type: { en: "Full-time", ur: "فل ٹائم" },
    summary: {
      en: "Help patients navigate appointments, insurance support, and service recovery with empathy and speed.",
      ur: "مریضوں کو اپائنٹمنٹ، انشورنس سپورٹ اور سروس ریکوری میں ہمدردی اور رفتار کے ساتھ مدد دیں۔",
    },
    requirements: {
      en: ["Customer-facing healthcare experience", "English and Urdu fluency", "Comfort with CRM tools"],
      ur: ["ہیلتھ کیئر کسٹمر ایکسپیرینس", "انگریزی اور اردو میں مہارت", "CRM ٹولز سے واقفیت"],
    },
  },
  {
    slug: "radiology-technologist",
    title: { en: "Radiology Technologist", ur: "ریڈیالوجی ٹیکنالوجسٹ" },
    location: { en: "Diagnostics Wing", ur: "ڈائگناسٹکس ونگ" },
    type: { en: "Shift-based", ur: "شفٹ بیسڈ" },
    summary: {
      en: "Support MRI, CT, ultrasound, and digital imaging workflows with a strong commitment to patient safety.",
      ur: "MRI، CT، الٹراساؤنڈ اور ڈیجیٹل امیجنگ ورک فلو میں مریض کی حفاظت کو اولین ترجیح دیتے ہوئے کام کریں۔",
    },
    requirements: {
      en: ["Relevant diploma or degree", "Equipment handling skills", "Quality and safety awareness"],
      ur: ["متعلقہ ڈپلومہ یا ڈگری", "آلات کے استعمال کی مہارت", "کوالٹی اور سیفٹی شعور"],
    },
  },
];

const defaultFaqs: FaqItem[] = [
  {
    question: { en: "How do I book an appointment?", ur: "میں اپائنٹمنٹ کیسے بک کر سکتا ہوں؟" },
    answer: {
      en: "Use the appointment form, call the hospital helpline, or start a WhatsApp chat. Our team will confirm the schedule after reviewing your request.",
      ur: "اپائنٹمنٹ فارم، ہسپتال ہیلپ لائن یا واٹس ایپ چیٹ استعمال کریں۔ ہماری ٹیم آپ کی درخواست دیکھنے کے بعد وقت کی تصدیق کرے گی۔",
    },
  },
  {
    question: {
      en: "Do you accept insurance and corporate panels?",
      ur: "کیا آپ انشورنس اور کارپوریٹ پینلز قبول کرتے ہیں؟",
    },
    answer: {
      en: "Yes. We work with major insurance and takaful partners. The insurance desk can confirm pre-approval and panel coverage before admission.",
      ur: "جی ہاں۔ ہم بڑی انشورنس اور تکافل کمپنیوں کے ساتھ کام کرتے ہیں۔ ہماری انشورنس ڈیسک داخلے سے پہلے کوریج کی تصدیق کر سکتی ہے۔",
    },
  },
  {
    question: { en: "Is emergency care available 24/7?", ur: "کیا ایمرجنسی سروس 24/7 دستیاب ہے؟" },
    answer: {
      en: "Yes. The emergency department, ambulance coordination, and critical escalation teams operate around the clock.",
      ur: "جی ہاں۔ ایمرجنسی ڈیپارٹمنٹ، ایمبولینس کوآرڈینیشن اور کریٹیکل اسکیلیشن ٹیمیں چوبیس گھنٹے کام کرتی ہیں۔",
    },
  },
  {
    question: {
      en: "Can international patients arrange treatment remotely?",
      ur: "کیا بین الاقوامی مریض علاج پہلے سے ریموٹ طریقے سے ترتیب دے سکتے ہیں؟",
    },
    answer: {
      en: "Yes. Our international patient desk helps with travel planning, remote case review, and appointment coordination before arrival.",
      ur: "جی ہاں۔ ہمارا انٹرنیشنل پیشنٹ ڈیسک سفر کی تیاری، ریموٹ کیس ریویو اور آمد سے پہلے اپائنٹمنٹ کوآرڈینیٹ کرتا ہے۔",
    },
  },
  {
    question: {
      en: "How quickly will I hear back after sending a request?",
      ur: "درخواست بھیجنے کے بعد مجھے کتنی جلد جواب ملے گا؟",
    },
    answer: {
      en: "Most appointment and inquiry requests are reviewed within business hours on the same day, while urgent queries are escalated sooner.",
      ur: "زیادہ تر اپائنٹمنٹ اور سوالات کا جائزہ کاروباری اوقات میں اسی دن لیا جاتا ہے، جبکہ فوری کیسز پہلے دیکھے جاتے ہیں۔",
    },
  },
];

const defaultTestimonials: Testimonial[] = [
  {
    name: "Amina Rashid",
    role: { en: "Cardiology Patient", ur: "کارڈیالوجی مریض" },
    quote: {
      en: "From the first emergency call to discharge planning, every team member was calm, clear, and deeply professional.",
      ur: "پہلی ایمرجنسی کال سے لے کر ڈسچارج پلاننگ تک، ہر ٹیم ممبر پرسکون، واضح اور انتہائی پروفیشنل تھا۔",
    },
  },
  {
    name: "Bilal Zafar",
    role: { en: "Stroke Recovery Family", ur: "فالج سے صحت یابی کے مریض کا خاندان" },
    quote: {
      en: "The neurologist explained every step and the rehab team gave us a real recovery roadmap.",
      ur: "نیورولوجسٹ نے ہر مرحلہ واضح کیا اور بحالی ٹیم نے ہمیں حقیقی ریکوری روڈ میپ دیا۔",
    },
  },
  {
    name: "Sadia Iqbal",
    role: { en: "Executive Checkup Client", ur: "ایگزیکٹو چیک اپ کلائنٹ" },
    quote: {
      en: "The entire checkup was efficient, respectful, and surprisingly easy to navigate.",
      ur: "پورا چیک اپ موثر، باوقار اور حیرت انگیز طور پر آسان تھا۔",
    },
  },
];

export const insurancePartners: string[] = rawOverrideContent.insurancePartners?.length
  ? rawOverrideContent.insurancePartners
  : defaultInsurancePartners;

export const blogPosts: BlogPost[] = rawOverrideContent.blogPosts?.length
  ? rawOverrideContent.blogPosts
  : defaultBlogPosts;

export const careerOpenings: CareerOpening[] = rawOverrideContent.careerOpenings?.length
  ? rawOverrideContent.careerOpenings
  : defaultCareerOpenings;

export const faqs: FaqItem[] = rawOverrideContent.faqs?.length
  ? rawOverrideContent.faqs
  : defaultFaqs;

export const testimonials: Testimonial[] = rawOverrideContent.testimonials?.length
  ? rawOverrideContent.testimonials
  : defaultTestimonials;

export const adminSeedContent: AdminContent = {
  hospitalMeta,
  departments: rawOverrideContent.departments?.length
    ? rawOverrideContent.departments
    : defaultDepartments,
  doctors,
  services,
  insurancePartners,
  blogPosts,
  careerOpenings,
  faqs,
  testimonials,
};

export const homeCopy = {
  heroBadge: {
    en: "Battagram access to general medicine, surgical care, diagnostics, and WhatsApp support",
    ur: "بٹگرام میں جنرل میڈیسن، سرجیکل کیئر، ڈائگناسٹکس اور واٹس ایپ سپورٹ",
  },
  heroTitle: {
    en: "Professional general and surgical hospital care for families across Battagram.",
    ur: "بٹگرام کے خاندانوں کے لیے پیشہ ورانہ جنرل اور سرجیکل ہسپتال نگہداشت۔",
  },
  heroDescription: {
    en: "Zain General And Surgical Hospital Battagram brings consultations, urgent care, surgical services, diagnostics, and patient guidance together near Tablighi Markaz Battagram.",
    ur: "زین جنرل اینڈ سرجیکل ہسپتال بٹگرام مشاورت، فوری نگہداشت، سرجیکل سروسز، ڈائگناسٹکس اور مریض رہنمائی کو تبلیغی مرکز بٹگرام کے قریب ایک جگہ فراہم کرتا ہے۔",
  },
  appointmentCta: { en: "Request Appointment", ur: "اپائنٹمنٹ کی درخواست" },
  doctorCta: { en: "Find a Doctor", ur: "ڈاکٹر تلاش کریں" },
  whatsappCta: { en: "Chat on WhatsApp", ur: "واٹس ایپ پر رابطہ کریں" },
  specialtyTitle: { en: "Clinical specialties", ur: "اہم طبی شعبے" },
  specialtyText: {
    en: "Care pathways designed to move patients from first assessment to treatment with clear guidance.",
    ur: "ایسے کیئر راستے جو مریض کو ابتدائی تشخیص سے علاج تک واضح رہنمائی کے ساتھ لے جاتے ہیں۔",
  },
  doctorTitle: { en: "Featured consultants", ur: "نمایاں کنسلٹنٹس" },
  doctorText: {
    en: "Experienced clinicians across essential specialties with clear, family-friendly communication.",
    ur: "اہم شعبوں میں تجربہ کار معالجین جو واضح اور خاندان دوست انداز میں رہنمائی دیتے ہیں۔",
  },
  serviceTitle: { en: "Hospital services", ur: "ہسپتال خدمات" },
  serviceText: {
    en: "Support beyond consultation, from admissions and surgery to diagnostics and recovery guidance.",
    ur: "مشاورت سے آگے مکمل سہولت، داخلے اور سرجری سے لے کر ڈائگناسٹکس اور ریکوری رہنمائی تک۔",
  },
  insuranceTitle: { en: "Insurance and panel support", ur: "انشورنس اور پینل سپورٹ" },
  insuranceText: {
    en: "Clear support for panel checks, admission coordination, and patient assistance before treatment.",
    ur: "علاج سے پہلے پینل چیک، داخلہ کوآرڈینیشن اور مریض رہنمائی کے لیے واضح سپورٹ۔",
  },
  testimonialTitle: { en: "What patients value", ur: "مریض کیا پسند کرتے ہیں" },
  testimonialText: {
    en: "Patient experiences shaped by prompt support, respectful treatment, and clear communication.",
    ur: "مریضوں کے تجربات جو فوری مدد، باوقار رویے اور واضح رابطے سے تشکیل پاتے ہیں۔",
  },
  faqTitle: { en: "Common questions", ur: "عام سوالات" },
  faqText: {
    en: "Answers to the questions patients and families usually ask before visiting the hospital.",
    ur: "وہ جوابات جو مریض اور خاندان ہسپتال آنے سے پہلے عام طور پر پوچھتے ہیں۔",
  },
};

export const stats = [
  { value: "24/7", label: { en: "Urgent patient support", ur: "فوری مریض سپورٹ" } },
  { value: "General + Surgical", label: { en: "Core hospital care", ur: "بنیادی ہسپتال نگہداشت" } },
  { value: "Battagram", label: { en: "Convenient local access", ur: "مقامی آسان رسائی" } },
  { value: "WhatsApp", label: { en: "Fast appointment help", ur: "تیز اپائنٹمنٹ مدد" } },
];

export const navItems = [
  { key: "about", label: { en: "About", ur: "ہمارے بارے میں" } },
  { key: "departments", label: { en: "Departments", ur: "شعبے" } },
  { key: "doctors", label: { en: "Doctors", ur: "ڈاکٹرز" } },
  { key: "services", label: { en: "Services", ur: "خدمات" } },
  { key: "insurance", label: { en: "Insurance", ur: "انشورنس" } },
  { key: "blog", label: { en: "Blog", ur: "بلاگ" } },
  { key: "careers", label: { en: "Careers", ur: "کریئرز" } },
  { key: "faq", label: { en: "FAQs", ur: "سوالات" } },
  { key: "contact", label: { en: "Contact", ur: "رابطہ" } },
];

export const pageIntroCopy = {
  about: {
    title: { en: "A Battagram hospital built around trust, clarity, and timely care.", ur: "بٹگرام کا ایک ہسپتال جو اعتماد، وضاحت اور بروقت نگہداشت کے لیے بنایا گیا ہے۔" },
    description: {
      en: "We combine outpatient consultation, surgical services, diagnostics, and patient support in one coordinated local hospital environment.",
      ur: "ہم آؤٹ پیشنٹ مشاورت، سرجیکل سروسز، ڈائگناسٹکس اور مریض سپورٹ کو ایک مربوط مقامی ہسپتال ماحول میں یکجا کرتے ہیں۔",
    },
  },
  departments: {
    title: { en: "Specialist departments for every stage of care.", ur: "نگہداشت کے ہر مرحلے کے لیے اسپیشلسٹ شعبے۔" },
    description: {
      en: "Explore the clinical teams, treatment pathways, and technology supporting patients from first visit to recovery.",
      ur: "کلینیکل ٹیموں، علاج کے راستوں اور ٹیکنالوجی کو دریافت کریں جو مریض کو پہلی وزٹ سے ریکوری تک سپورٹ کرتی ہے۔",
    },
  },
  doctors: {
    title: { en: "Consultants patients can trust.", ur: "وہ کنسلٹنٹس جن پر مریض اعتماد کر سکیں۔" },
    description: {
      en: "Experienced specialists with multilingual communication and coordinated support across inpatient and outpatient care.",
      ur: "تجربہ کار ماہرین، کثیر لسانی رابطے اور ان پیشنٹ و آؤٹ پیشنٹ نگہداشت میں مربوط سپورٹ کے ساتھ۔",
    },
  },
  services: {
    title: { en: "Services designed around the patient journey.", ur: "مریض کے سفر کے مطابق ڈیزائن کی گئی خدمات۔" },
    description: {
      en: "From admissions and surgery to executive checkups and international care, support is built into every step.",
      ur: "داخلے اور سرجری سے لے کر ایگزیکٹو چیک اپ اور بین الاقوامی نگہداشت تک، ہر مرحلے میں مکمل سپورٹ موجود ہے۔",
    },
  },
  insurance: {
    title: { en: "Insurance support that reduces friction.", ur: "ایسی انشورنس سپورٹ جو عمل کو آسان بنائے۔" },
    description: {
      en: "Our panel and pre-approval desk works with major insurers and employers to streamline admissions and claims.",
      ur: "ہمارا پینل اور پری اپروول ڈیسک بڑی انشورنس کمپنیوں اور اداروں کے ساتھ مل کر داخلے اور کلیمز کو آسان بناتا ہے۔",
    },
  },
  blog: {
    title: { en: "Clear medical information for everyday decisions.", ur: "روزمرہ فیصلوں کے لیے واضح طبی معلومات۔" },
    description: {
      en: "Practical health guidance, specialist insights, and preventive advice written for patients and families.",
      ur: "مریضوں اور خاندانوں کے لیے عملی صحت رہنمائی، اسپیشلسٹ بصیرت اور احتیاطی مشورے۔",
    },
  },
  careers: {
    title: { en: "Build your career with a patient-first hospital team.", ur: "مریض کو ترجیح دینے والی ہسپتال ٹیم کے ساتھ اپنا کیریئر بنائیں۔" },
    description: {
      en: "We are growing teams across nursing, diagnostics, clinical operations, and patient services.",
      ur: "ہم نرسنگ، ڈائگناسٹکس، کلینیکل آپریشنز اور مریض خدمات میں ٹیمیں بڑھا رہے ہیں۔",
    },
  },
  faq: {
    title: { en: "Helpful answers before you arrive.", ur: "آمد سے پہلے مددگار جوابات۔" },
    description: {
      en: "Questions about appointments, emergency access, insurance, and patient support answered in one place.",
      ur: "اپائنٹمنٹ، ایمرجنسی رسائی، انشورنس اور مریض سپورٹ سے متعلق سوالات کے جوابات ایک جگہ۔",
    },
  },
  contact: {
    title: { en: "Reach Zain General And Surgical Hospital Battagram quickly.", ur: "زین جنرل اینڈ سرجیکل ہسپتال بٹگرام سے فوری رابطہ کریں۔" },
    description: {
      en: "Phone, WhatsApp, patient support, and location details are available from one page.",
      ur: "فون، واٹس ایپ، مریض سپورٹ اور مقام کی معلومات ایک ہی صفحے پر دستیاب ہیں۔",
    },
  },
  appointment: {
    title: { en: "Request an appointment in minutes.", ur: "چند منٹ میں اپائنٹمنٹ کی درخواست دیں۔" },
    description: {
      en: "Tell us your preferred department, doctor, date, and contact details. Our scheduling team will confirm the appointment.",
      ur: "اپنا پسندیدہ شعبہ، ڈاکٹر، تاریخ اور رابطے کی معلومات دیں۔ ہماری شیڈولنگ ٹیم اپائنٹمنٹ کی تصدیق کرے گی۔",
    },
  },
};

export function copyText(text: LocalizedText, locale: Locale) {
  return text[locale];
}

export function getDepartment(slug: string) {
  return departments.find((department) => department.slug === slug);
}

export function getDoctor(slug: string) {
  return doctors.find((doctor) => doctor.slug === slug);
}

export function getBlogPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}

export function getCareerOpening(slug: string) {
  return careerOpenings.find((opening) => opening.slug === slug);
}
