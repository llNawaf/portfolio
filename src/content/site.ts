/**
 * All portfolio content lives here, in English and Arabic.
 * Edit this file to change text, reorder projects or add a certificate.
 * Short interface words (buttons, menu) are in messages/en.json and messages/ar.json.
 */
import type { StaticImageData } from "next/image";
import comptiaCertificate from "@/assets/certificates/comptia-security-plus.png";
import oracleCertificate from "@/assets/certificates/oracle-oci-foundations.jpg";
import ibmCertificate from "@/assets/certificates/ibm-lifelong-professional-skills.jpg";
import hmsPoster from "@/assets/previews/hms.jpg";
import ivPoster from "@/assets/previews/iv.jpg";
import jurahArPoster from "@/assets/previews/jurah-ar.jpg";
import jurahEnPoster from "@/assets/previews/jurah-en.jpg";
import jurahHealthAr from "@/assets/projects/jurah-health-ar.jpg";
import jurahHealthEn from "@/assets/projects/jurah-health-en.jpg";
import ivPrototype from "@/assets/projects/smart-iv-prototype.jpg";
import type { LogoName } from "@/components/logos";

export type Locale = "en" | "ar";
export type Text = { en: string; ar: string };
/** Plain strings are the same in both languages (product names, for example). */
export type MaybeText = Text | string;

export const pick = (value: MaybeText, locale: Locale) => (typeof value === "string" ? value : value[locale]);

/* ------------------------------------------------------------------ */
/* Profile and hero                                                    */
/* ------------------------------------------------------------------ */

export type FactIcon = "university" | "degree" | "calendar" | "location";

export const profile = {
  name: { en: "Nawaf Almatrafi", ar: "نواف المطرفي" },
  /** The direction, under the name. In three parts so the hero can set the joining word differently. */
  title: {
    en: ["Cloud Security", " & ", "DevSecOps"],
    ar: ["الأمن السحابي", " و", "DevSecOps"],
  },
  /** What that means in practice, beneath it. The middle part is the path itself, which the hero underlines. */
  path: {
    en: ["I secure the path from ", "git\u00a0push to a running service", "."],
    ar: ["أؤمّن الطريق من ", "git\u00a0push إلى خدمة تعمل", "."],
  },
  facts: [
    {
      icon: "university",
      label: { en: "University", ar: "الجامعة" },
      value: { en: "Islamic University of Madinah", ar: "الجامعة الإسلامية بالمدينة المنورة" },
    },
    { icon: "degree", label: { en: "Degree", ar: "التخصص" }, value: { en: "Information Technology", ar: "تقنية المعلومات" } },
    { icon: "calendar", label: { en: "Expected graduation", ar: "التخرج المتوقع" }, value: "2027" },
    { icon: "location", label: { en: "Location", ar: "الموقع" }, value: { en: "Saudi Arabia", ar: "المملكة العربية السعودية" } },
  ] as { icon: FactIcon; label: Text; value: MaybeText }[],
  email: "nawafalmatrafi0@gmail.com",
  links: {
    linkedin: "https://www.linkedin.com/in/nawaf-almatrafi-35737a411/",
    github: "https://github.com/llNawaf",
    gitlab: "https://gitlab.com/llNawaf",
  },
  /** Used for search engines and link previews. */
  description: {
    en: "IT student at the Islamic University of Madinah focused on cloud security, DevSecOps and cloud infrastructure.",
    ar: "طالب تقنية معلومات في الجامعة الإسلامية بالمدينة المنورة، يركّز على أمن السحابة وDevSecOps والبنية التحتية السحابية.",
  },
};

/* ------------------------------------------------------------------ */
/* Section headings                                                    */
/* ------------------------------------------------------------------ */

export const sections = {
  // `lead`: the longer wording used by one of the heading treatments (data-about-head="worded").
  about: { title: { en: "About Me", ar: "نبذة عني" }, lead: { en: "What I work on", ar: "ما أعمل عليه" } },
  skills: { title: { en: "Skills & Technologies", ar: "المهارات والتقنيات" } },
  certifications: { title: { en: "Certifications", ar: "الشهادات" } },
  projects: { title: { en: "Featured Projects", ar: "أبرز المشاريع" } },
  contact: {
    title: { en: "Get in Touch", ar: "تواصل معي" },
    lead: {
      en: "Feel free to connect with me through email, LinkedIn, or GitHub.",
      ar: "يسعدني تواصلك عبر البريد الإلكتروني أو LinkedIn أو GitHub.",
    },
  },
};

/* ------------------------------------------------------------------ */
/* About                                                               */
/* ------------------------------------------------------------------ */

/** In reading order: the opening statement, who is behind it, the practical work, and what it is for. */
export const about: Text[] = [
  {
    en: "Focused on making infrastructure and application delivery more secure and reliable through Cloud Security and DevSecOps practices.",
    ar: "أركز على جعل البنية التحتية وعمليات نشر التطبيقات أكثر أمانًا وموثوقية، من خلال أمن السحابة وممارسات DevSecOps.",
  },
  {
    en: "An Information Technology student at the Islamic University of Madinah, with a cybersecurity foundation backed by CompTIA Security+ and a growing focus on securing cloud environments and infrastructure.",
    // U+200E keeps the "+" attached to "Security" inside the Arabic sentence.
    ar: "طالب تقنية معلومات في الجامعة الإسلامية بالمدينة المنورة، مع أساس معرفي في الأمن السيبراني تدعمه شهادة CompTIA Security+\u200E، واهتمام بتأمين البيئات السحابية والبنية التحتية.",
  },
  {
    en: "Hands-on project work includes containerizing and deploying applications with Docker and NGINX, building GitLab CI/CD pipelines, and integrating secret and dependency scanning, access-control tests, and service health checks.",
    ar: "تشمل المشاريع التطبيقية بناء وتشغيل تطبيقات باستخدام Docker وNGINX، وإعداد مسارات CI/CD عبر GitLab، ودمج فحوصات الأسرار والتبعيات واختبارات التحكم بالوصول وفحوصات صحة الخدمات.",
  },
  {
    en: "These efforts aim to help engineering teams reduce configuration errors, improve deployment reliability, and gain clearer operational visibility through repeatable, security-conscious workflows.",
    ar: "يركز هذا العمل على مساعدة فرق التقنية في تقليل أخطاء الإعداد، وتحسين موثوقية النشر، ورفع وضوح حالة الأنظمة من خلال عمليات أكثر أمانًا وقابلية للتكرار.",
  },
];

/* ------------------------------------------------------------------ */
/* Skills                                                              */
/* ------------------------------------------------------------------ */

/** Generic icons for concepts that have no product logo (shown in the site's accent colour). */
export type SkillGlyph = "key" | "network" | "activity" | "logs" | "shield" | "chart" | "cpu";

export type Skill = { label: MaybeText; logo?: LogoName; glyph?: SkillGlyph };
export type SkillGroup = { id: string; title: Text; items: Skill[] };

export const skillsTitle: Text = { en: "Technical Skills", ar: "المهارات التقنية" };

/**
 * The CV's hard skills, with the programming languages beside them. Titles that repeat a group (Cloud Security, DevSecOps,
 * CI/CD) are the groups themselves. Pipeline Security stands for the secret-scan and dependency-audit jobs in both
 * deployment labs; the access-control work is told in its project.
 */
export const skillGroups: SkillGroup[] = [
  {
    id: "cloud",
    title: { en: "Cloud Security & Infrastructure", ar: "أمن السحابة والبنية التحتية" },
    items: [
      { label: "AWS CloudTrail", logo: "aws" },
      { label: "Oracle Cloud Infrastructure (OCI)", logo: "oracle" },
      { label: { en: "Identity & Access Management (IAM)", ar: "إدارة الهوية والوصول (IAM)" }, glyph: "key" },
      { label: { en: "Cloud Networking", ar: "شبكات السحابة" }, glyph: "network" },
      { label: { en: "Security Monitoring", ar: "المراقبة الأمنية" }, glyph: "activity" },
      { label: { en: "Log Analysis", ar: "تحليل السجلات" }, glyph: "logs" },
    ],
  },
  {
    id: "delivery",
    title: { en: "DevSecOps & Deployment", ar: "DevSecOps والنشر" },
    items: [
      { label: "GitLab CI/CD", logo: "gitlab" },
      { label: "GitLab Runner", logo: "gitlab" },
      { label: { en: "Pipeline Security", ar: "أمن مسارات النشر" }, glyph: "shield" },
      { label: "Docker", logo: "docker" },
      { label: "Docker Compose", logo: "docker" },
      { label: "NGINX", logo: "nginx" },
    ],
  },
  {
    id: "systems",
    title: { en: "Systems & Tools", ar: "الأنظمة والأدوات" },
    items: [
      { label: "Linux", logo: "linux" },
      { label: "Bash", logo: "gnubash" },
      { label: "Git", logo: "git" },
    ],
  },
  {
    id: "programming",
    title: { en: "Programming", ar: "لغات البرمجة" },
    items: [
      { label: "Python", logo: "python" },
      { label: "Java", logo: "java" },
      { label: "JavaScript", logo: "javascript" },
    ],
  },
];

export type SoftSkillIcon = "search" | "notes" | "ownership" | "verify" | "radar" | "team";

/**
 * Each one can be pointed to: causes traced in both labs' READMEs, tests and measured results (including the poor ones),
 * published limitations, maintained repositories, and leading the Jurah team.
 */
export const softSkills = {
  title: { en: "Soft Skills", ar: "نقاط القوة المهنية" },
  items: [
    { icon: "search", label: { en: "Root Cause Analysis", ar: "تحليل الأسباب الجذرية" } },
    { icon: "radar", label: { en: "Risk Awareness", ar: "الوعي بالمخاطر" } },
    { icon: "verify", label: { en: "Evidence-Based Verification", ar: "التحقق بالأدلة" } },
    { icon: "notes", label: { en: "Technical Documentation", ar: "التوثيق التقني" } },
    { icon: "ownership", label: { en: "Ownership & Accountability", ar: "تحمل المسؤولية" } },
    { icon: "team", label: { en: "Team Leadership", ar: "قيادة الفريق" } },
  ] as { icon: SoftSkillIcon; label: Text }[],
};

/** Icons for the technology tags on project cards (same component and hover as the skills). */
export const tagIcons: Record<string, { logo?: LogoName; glyph?: SkillGlyph }> = {
  Docker: { logo: "docker" },
  NGINX: { logo: "nginx" },
  MySQL: { logo: "mysql" },
  "GitLab CI/CD": { logo: "gitlab" },
  Laravel: { logo: "laravel" },
  Linux: { logo: "linux" },
  Flutter: { logo: "flutter" },
  Supabase: { logo: "supabase" },
  PostgreSQL: { logo: "postgresql" },
  "Row Level Security": { glyph: "shield" },
  "Node.js": { logo: "nodedotjs" },
  "Express.js": { logo: "express" },
  Python: { logo: "python" },
  "scikit-learn": { logo: "scikitlearn" },
  "AWS CloudTrail": { logo: "aws" },
  "Data Analysis": { glyph: "chart" },
  // ESP32 is Espressif's chip: shown with the Espressif mark.
  ESP32: { logo: "espressif" },
  // HX711 is a generic load-cell amplifier with no brand mark.
  HX711: { glyph: "cpu" },
  Arduino: { logo: "arduino" },
  FastAPI: { logo: "fastapi" },
  React: { logo: "react" },
};

/* ------------------------------------------------------------------ */
/* Certifications                                                      */
/* ------------------------------------------------------------------ */

export type Certification = {
  /** Exact title as printed on the credential. */
  name: string;
  issuer: string;
  image: StaticImageData;
  imageAlt: Text;
  /** Short text inside the seal, and the text that runs around it. */
  seal: string;
  ring: string;
  details: { label: Text; value: MaybeText }[];
  /** Public verification page, if one exists. */
  credentialUrl?: string;
  /** "badge" shows "Badge earned" instead of "Certified". */
  kind?: "certification" | "badge";
};

export const certifications: Certification[] = [
  {
    name: "CompTIA Security+",
    issuer: "CompTIA",
    image: comptiaCertificate,
    imageAlt: { en: "CompTIA Security+ certificate", ar: "شهادة CompTIA Security+" },
    seal: "Security+",
    ring: "COMPTIA · CERTIFIED · SY0-701 · ",
    details: [
      { label: { en: "Exam", ar: "الاختبار" }, value: "SY0-701" },
      { label: { en: "Issued", ar: "تاريخ الإصدار" }, value: { en: "September 19, 2026", ar: "19 سبتمبر 2026" } },
      { label: { en: "Expires", ar: "تاريخ الانتهاء" }, value: { en: "September 19, 2029", ar: "19 سبتمبر 2029" } },
    ],
    credentialUrl: "https://www.credly.com/badges/b4bd10be-9465-44de-8034-2cf00cbf4daa/public_url",
  },
  {
    name: "Oracle Cloud Infrastructure Certified Foundations Associate",
    issuer: "Oracle",
    image: oracleCertificate,
    imageAlt: {
      en: "Oracle Cloud Infrastructure Certified Foundations Associate certificate",
      ar: "شهادة Oracle Cloud Infrastructure Certified Foundations Associate",
    },
    seal: "OCI",
    ring: "ORACLE · CERTIFIED · FOUNDATIONS · ",
    details: [
      { label: { en: "Issued", ar: "تاريخ الإصدار" }, value: { en: "December 19, 2026", ar: "19 ديسمبر 2026" } },
      {
        label: { en: "eCertificate valid until", ar: "صلاحية الشهادة الإلكترونية" },
        value: { en: "December 19, 2028", ar: "حتى 19 ديسمبر 2028" },
      },
    ],
    credentialUrl:
      "https://catalog-education.oracle.com/ords/certview/sharebadge?id=9be57afd92ff9dca10a01ee25c1ed4a925c286ed080d8f89f09b1edc1f0070c5",
  },
  {
    name: "Lifelong Professional Skills",
    issuer: "IBM SkillsBuild",
    kind: "badge",
    image: ibmCertificate,
    imageAlt: {
      en: "IBM SkillsBuild Lifelong Professional Skills certificate",
      ar: "شهادة IBM SkillsBuild Lifelong Professional Skills",
    },
    seal: "IBM",
    ring: "IBM · SKILLSBUILD · DIGITAL BADGE · ",
    details: [
      { label: { en: "Issued", ar: "تاريخ الإصدار" }, value: { en: "December 19, 2026", ar: "19 ديسمبر 2026" } },
      { label: { en: "Level", ar: "المستوى" }, value: { en: "Foundational", ar: "تأسيسي" } },
    ],
    credentialUrl: "https://www.credly.com/badges/d0b05456-9946-4b37-88d5-29d1cdb54919/public_url",
  },
];

/* ------------------------------------------------------------------ */
/* Projects                                                            */
/* ------------------------------------------------------------------ */

/**
 * A screen recording of the running project: /public/previews/<src>.webm and .mp4,
 * with its first frame as the still image (shown before playback and with reduced motion).
 */
export type Preview = { src: string; poster: StaticImageData };

export type ProjectVisual =
  | { kind: "phones"; video: Record<Locale, Preview>; back: Record<Locale, StaticImageData>; alt: Text }
  | { kind: "laptop"; video: Preview; alt: Text; overlay?: "pipeline" | "hardware" }
  | { kind: "terminal" }
  | { kind: "events" };

export type Project = {
  slug: string;
  title: Text;
  /** The kind of project, above the title. */
  category: Text;
  /** Beside the category: team or attribution. */
  meta: Text;
  description: Text;
  /** The same facts for a glance: what it is, then the detail that matters. */
  brief: { what: Text; detail: Text };
  /** A discreet line under the description, e.g. what the preview recording shows. */
  note?: Text;
  tags: string[];
  github?: string;
  visual: ProjectVisual;
  /** A photograph shown first. `film` begins with that photograph and plays in its place, before the recording. */
  cover?: { image: StaticImageData; film?: string; alt: Text };
};

export const projects: Project[] = [
  {
    slug: "hospital-devsecops",
    title: { en: "HospitalMS DevSecOps Deployment Lab", ar: "معمل DevSecOps لنشر نظام إدارة المستشفى" },
    category: { en: "DevSecOps Lab", ar: "معمل DevSecOps" },
    meta: { en: "Open-source app · deployment and security", ar: "تطبيق مفتوح المصدر · النشر والأمن" },
    description: {
      en: "An open-source hospital management system, packaged with Docker Compose, MySQL and NGINX and deployed through GitLab CI/CD. I built the containers and the pipeline, fixed the problems that appeared on Linux, and closed a flaw that let any signed-in user open the admin panel.",
      ar: "نظام مفتوح المصدر لإدارة المستشفيات، يعمل عبر Docker Compose وMySQL وNGINX ويُنشر من خلال GitLab CI/CD. أعددت الحاويات ومسار النشر، وعالجت المشكلات التي ظهرت على Linux، وأغلقت ثغرة كانت تتيح لأي مستخدم مسجَّل فتح لوحة الإدارة.",
    },
    brief: {
      what: { en: "An open-source hospital system that runs in containers and deploys through GitLab CI/CD.", ar: "نظام مستشفى مفتوح المصدر، يعمل داخل حاويات ويُنشر عبر GitLab CI/CD." },
      detail: { en: "I built the containers and the pipeline, and closed a flaw that let any signed-in user open the admin panel.", ar: "أعددت الحاويات ومسار النشر، وأغلقت ثغرة كانت تتيح لأي مستخدم مسجَّل فتح لوحة الإدارة." },
    },
    tags: ["Docker", "NGINX", "MySQL", "GitLab CI/CD", "Laravel", "Linux"],
    github: "https://github.com/llNawaf/hospital-management-devsecops-lab",
    visual: {
      kind: "laptop",
      // Recorded on the local Docker stack with synthetic data: dashboard, patients, appointments, beds.
      video: { src: "hms", poster: hmsPoster },
      alt: {
        en: "Recording of the deployed hospital app with synthetic data: dashboard, patients, appointments and beds",
        ar: "تسجيل للتطبيق المنشور ببيانات وهمية: لوحة التحكم والمرضى والمواعيد والأسرّة",
      },
      overlay: "pipeline",
    },
  },
  {
    slug: "jurah",
    title: { en: "Jurah: Medication Tracking App", ar: "جرعة: تطبيق متابعة الأدوية" },
    category: { en: "Mobile Application", ar: "تطبيق جوال" },
    meta: { en: "Team project · Team leader", ar: "مشروع جماعي · قائد الفريق" },
    description: {
      en: "A medication app built with Flutter and Supabase. Patients follow their daily doses and record health readings, and their care provider can see how well they are keeping to the plan. I led the team, matched the data models to our design, and added tests for who can see a patient's records.",
      ar: "تطبيق أدوية مبني بـ Flutter وSupabase. يتابع المريض جرعاته اليومية ويسجل قراءاته الصحية، ويرى مقدم الرعاية مدى التزامه بالخطة. قدت الفريق، وطابقت نماذج البيانات مع تصميمنا، وأضفت اختبارات لصلاحيات الاطلاع على سجلات المريض.",
    },
    brief: {
      what: { en: "Helps patients keep to their medication, and lets their care provider follow how it is going.", ar: "يساعد المرضى على الالتزام بأدويتهم، ويتيح لمقدم الرعاية متابعة ذلك." },
      detail: { en: "I led the team, matched the data models to our design, and added tests for who can see a patient's records.", ar: "قدت الفريق، وطابقت نماذج البيانات مع تصميمنا، وأضفت اختبارات لصلاحيات الاطلاع على سجلات المريض." },
    },
    tags: ["Flutter", "Supabase", "PostgreSQL", "Row Level Security"],
    github: "https://github.com/llNawaf/JurahProject",
    visual: {
      kind: "phones",
      // The app's web build in its own Dark Mode, recorded with demo data served locally.
      video: { en: { src: "jurah-en", poster: jurahEnPoster }, ar: { src: "jurah-ar", poster: jurahArPoster } },
      back: { en: jurahHealthEn, ar: jurahHealthAr },
      alt: {
        en: "Recording of the Jurah patient app in dark mode with demo data: a dose marked as taken, health, weekly report and appointments",
        ar: "تسجيل لتطبيق جرعة في الوضع الداكن ببيانات تجريبية: تحديد جرعة كمأخوذة والصحة والتقرير الأسبوعي والمواعيد",
      },
    },
  },
  {
    slug: "nodejs-deployment",
    title: { en: "Node.js CI/CD Deployment Lab", ar: "معمل نشر Node.js عبر CI/CD" },
    category: { en: "Backend & CI/CD", ar: "تطوير خلفي وCI/CD" },
    meta: { en: "Tutorial API · deployment and tests", ar: "واجهة من درس تعليمي · النشر والاختبارات" },
    description: {
      en: "A small Express.js API for practising the whole path from a code push to a running service, with Docker Compose, MySQL, NGINX and GitLab CI/CD. I built the containers, the pipeline and six integration tests. A release fails if the new version cannot reach its database.",
      ar: "واجهة برمجية صغيرة بـ Express.js للتدرّب على المسار كاملًا، من رفع الكود إلى تشغيل الخدمة، باستخدام Docker Compose وMySQL وNGINX وGitLab CI/CD. أعددت الحاويات ومسار النشر وستة اختبارات تكامل. ويفشل النشر إذا تعذّر على النسخة الجديدة الوصول إلى قاعدة بياناتها.",
    },
    brief: {
      what: { en: "A small Express.js API for practising the whole path from a code push to a running service.", ar: "واجهة برمجية صغيرة بـ Express.js للتدرّب على المسار كاملًا، من رفع الكود إلى تشغيل الخدمة." },
      detail: { en: "I built the containers, the pipeline and six integration tests. A release fails if it cannot reach its database.", ar: "أعددت الحاويات ومسار النشر وستة اختبارات تكامل. ويفشل النشر إذا تعذّر الوصول إلى قاعدة البيانات." },
    },
    tags: ["Node.js", "Express.js", "Docker", "NGINX", "MySQL", "GitLab CI/CD"],
    github: "https://github.com/llNawaf/nodejs-deployment-lab",
    visual: { kind: "terminal" },
  },
  {
    slug: "cloudtrail-ml",
    title: { en: "AWS CloudTrail Security ML Project", ar: "مشروع تعلّم آلي لأمن سجلات AWS CloudTrail" },
    category: { en: "Cloud Security & Machine Learning", ar: "أمن السحابة والتعلم الآلي" },
    meta: { en: "Team project · data preparation", ar: "مشروع جماعي · تجهيز البيانات" },
    description: {
      en: "A university project that tests whether a single AWS CloudTrail event can be recognized as part of an attack. I explored and prepared the data. The model did well in validation but missed most attacks in new data, and the project shows why.",
      ar: "مشروع جامعي يختبر إمكانية التعرّف على الهجوم من حدث واحد في سجلات AWS CloudTrail. تولّيت استكشاف البيانات وتجهيزها. كانت نتائج النموذج جيدة في مرحلة التحقق، لكنه لم يكتشف معظم الهجمات في البيانات الجديدة، ويوضح المشروع السبب.",
    },
    brief: {
      what: { en: "Tests whether a single AWS CloudTrail event can be recognized as part of an attack.", ar: "يختبر إمكانية التعرّف على الهجوم من حدث واحد في سجلات AWS CloudTrail." },
      detail: { en: "I explored and prepared the data. The model did well in validation but missed most attacks in new data, and the project shows why.", ar: "تولّيت استكشاف البيانات وتجهيزها. نجح النموذج في مرحلة التحقق، لكنه لم يكتشف معظم الهجمات في البيانات الجديدة، ويوضح المشروع السبب." },
    },
    tags: ["Python", "scikit-learn", "AWS CloudTrail", "Data Analysis"],
    github: "https://github.com/llNawaf/cloudtrail-attack-classification",
    visual: { kind: "events" },
  },
  {
    slug: "smart-iv",
    title: { en: "Smart IV Bag Monitoring System", ar: "نظام مراقبة أكياس المحاليل الوريدية" },
    category: { en: "IoT Project", ar: "مشروع إنترنت الأشياء" },
    meta: { en: "Academic prototype · not a medical device", ar: "نموذج أكاديمي · ليس جهازًا طبيًا" },
    description: {
      en: "A prototype that weighs an IV bag and shows how much fluid is left on a four-bed dashboard. I connected a load cell and a drip sensor, through an ESP32 and an Arduino, to a dashboard that flags low fluid and stopped flow.",
      ar: "نموذج يزن كيس المحلول ويعرض كمية السائل المتبقية على لوحة متابعة لأربعة أسرّة. ربطت حساس الوزن وحساس القطرات، عبر ESP32 وArduino، بلوحة تنبّه عند انخفاض السائل أو توقف التدفق.",
    },
    brief: {
      what: { en: "Shows how much fluid is left in an IV bag on a four-bed dashboard.", ar: "يعرض كمية السائل المتبقية في كيس المحلول على لوحة متابعة لأربعة أسرّة." },
      detail: { en: "I connected the weight and drip sensors to a dashboard that flags low fluid and stopped flow.", ar: "ربطت حساس الوزن وحساس القطرات بلوحة تنبّه عند انخفاض السائل أو توقف التدفق." },
    },
    note: {
      en: "One bed reads real sensors and three are simulated. The dashboard recordings use simulated data, and the alerts were tested in simulation.",
      ar: "سرير واحد يقرأ حساسات حقيقية، وثلاثة أسرّة محاكاة. بيانات لوحة المتابعة في التسجيلات محاكاة، واختُبرت التنبيهات بالمحاكاة.",
    },
    tags: ["ESP32", "HX711", "Arduino", "FastAPI", "React"],
    github: "https://github.com/llNawaf/smart-iv-monitor",
    visual: {
      kind: "laptop",
      // Recorded in simulation mode at the simulator's own drain speed setting: Bed 04 drains into
      // Low fluid, Bed 02 is opened while Flow stopped and resumed with the app's own control.
      video: { src: "iv", poster: ivPoster },
      alt: {
        en: "Recording of the ward dashboard in simulation mode: bags draining, a bed turning Low fluid, and a stopped bed resumed from its detail page",
        ar: "تسجيل للوحة الأسرّة في وضع المحاكاة: مستويات الأكياس تنخفض، وسرير يتحوّل إلى انخفاض السائل، وسرير متوقف يُستأنف من صفحته",
      },
      overlay: "hardware",
    },
    cover: {
      image: ivPrototype,
      // Cut from the original footage and photographs of the prototype; the laptop in it runs simulation mode, as its header says.
      film: "iv-hardware",
      alt: {
        en: "Photograph of the working prototype: an IV bag hanging from the load cell, a laser and sensor on the frame, the wired ESP32 and Arduino boards, and the monitoring dashboard on a laptop",
        ar: "صورة للنموذج أثناء عمله: كيس محلول معلّق بحساس الوزن، وليزر ومستشعر على الهيكل، ولوحتا ESP32 وArduino موصولتان، ولوحة المراقبة على شاشة حاسوب",
      },
    },
  },
];

/**
 * Replayed in the Node.js lab card. Commands and output were captured from a real run of the
 * lab's compose stack on 2026-12-19 (long JSON shortened with "…").
 */
export const terminalSession: { kind: "cmd" | "out" | "ok" | "warn"; text: string }[] = [
  { kind: "cmd", text: "docker compose up -d --build --wait" },
  { kind: "ok", text: " Container nodejs-portfolio-db-1     Healthy" },
  { kind: "ok", text: " Container nodejs-portfolio-app-1    Healthy" },
  { kind: "ok", text: " Container nodejs-portfolio-nginx-1  Healthy" },
  { kind: "cmd", text: "curl -s localhost:8082/deploy-check" },
  { kind: "out", text: '{"message":"Node.js automatic deployment successful"}' },
  { kind: "cmd", text: "curl -i localhost:8082/health" },
  { kind: "ok", text: "HTTP/1.1 200 OK" },
  { kind: "out", text: '{"status":"ok","database":"up"}' },
  { kind: "cmd", text: 'curl -s -X POST localhost:8082/api/tutorials -H \'content-type: application/json\' -d \'{"title":"CI/CD lab",…}\'' },
  { kind: "out", text: '{"id":3,"title":"CI/CD lab","description":"deployed with Docker","published":false,…}' },
  { kind: "cmd", text: "docker compose stop db" },
  { kind: "cmd", text: "curl -i localhost:8082/health" },
  { kind: "warn", text: "HTTP/1.1 503 Service Unavailable" },
  { kind: "out", text: '{"status":"error","database":"down"}' },
  { kind: "cmd", text: "docker compose start db" },
  { kind: "cmd", text: "docker compose --profile test run --rm test" },
  { kind: "ok", text: "# tests 6   # pass 6   # fail 0" },
];

/** Shown on the hospital lab card: `docker compose ps` from the same local run as the recording. */
export const hmsContainers = [
  { service: "app", status: "Up" },
  { service: "db", status: "Up (healthy)" },
  { service: "nginx", status: "Up" },
];

/** Shown in the hospital lab card: the stages in .gitlab-ci.yml. */
export const pipelineStages = [
  { stage: "test", jobs: ["unit_tests", "secret_scan", "dependency_audit"] },
  { stage: "build", jobs: ["check_docker"] },
  { stage: "deploy", jobs: ["build_deploy"] },
];

/** Shown in the CloudTrail card. Field names are from the dataset; the rows are illustrative. */
export const sampleEvents = [
  { event: "ListBuckets", source: "s3", identity: "IAMUser", label: "normal" },
  { event: "GetObject", source: "s3", identity: "AssumedRole", label: "normal" },
  { event: "PutObject", source: "s3", identity: "IAMUser", label: "attack" },
  { event: "DeleteObject", source: "s3", identity: "IAMUser", label: "attack" },
  { event: "AssumeRole", source: "sts", identity: "AWSService", label: "normal" },
] as const;

/** CloudTrail card, evaluation view. Figures from the project README (attack-related class). */
export const cloudtrailEvaluation = {
  development: 4216,
  test: 24087,
  model: "Balanced logistic regression, C=1",
  metrics: [
    { name: { en: "Precision", ar: "الدقة" }, validation: 93.46, test: 35.73 },
    { name: { en: "Recall", ar: "الاسترجاع" }, validation: 92.59, test: 26.77 },
    { name: { en: "F1", ar: "F1" }, validation: 93.02, test: 30.61 },
  ],
};
