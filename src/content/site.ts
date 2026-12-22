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
import jurahHealth from "@/assets/projects/jurah-health.png";
import type { LogoName } from "@/components/logos";

export type Locale = "en" | "ar";
export type Text = { en: string; ar: string };
/** Plain strings are the same in both languages (product names, for example). */
export type MaybeText = Text | string;

export const pick = (value: MaybeText, locale: Locale) => (typeof value === "string" ? value : value[locale]);

/* ------------------------------------------------------------------ */
/* Profile and hero                                                    */
/* ------------------------------------------------------------------ */

export type HeroIcon = "shield" | "workflow" | "server" | "terminal";
export type FactIcon = "university" | "degree" | "calendar" | "location";

export const profile = {
  name: { en: "Nawaf Almatrafi", ar: "نواف المطرفي" },
  title: {
    en: ["IT Student", "Cloud Security & DevSecOps"],
    ar: ["طالب تقنية معلومات", "الأمن السحابي وDevSecOps"],
  },
  focus: [
    { icon: "shield", label: { en: "Cloud Security", ar: "أمن السحابة" } },
    { icon: "workflow", label: "DevSecOps" },
    { icon: "server", label: { en: "Cloud Infrastructure", ar: "البنية التحتية السحابية" } },
    { icon: "terminal", label: { en: "Linux & Automation", ar: "Linux والأتمتة" } },
  ] as { icon: HeroIcon; label: MaybeText }[],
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
  email: "nawafalmutrafi0@gmail.com",
  links: {
    linkedin: "https://www.linkedin.com/in/nawaf-almatrafi-35737a411/",
    github: "https://github.com/llNawaf",
    gitlab: "https://gitlab.com/llNawaf",
  },
  /** Put a PDF in /public and set its path here (for example "/resume.pdf") to show the résumé button. */
  resumeUrl: "",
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
  about: { title: { en: "About Me", ar: "نبذة عني" } },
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

export const about: Text[] = [
  {
    en: "Information Technology student focused on Cloud Security and DevSecOps, with a cybersecurity foundation backed by CompTIA Security+.",
    // U+200E keeps the "+" attached to "Security" inside the Arabic sentence.
    ar: "طالب تقنية معلومات يركز على الأمن السحابي وDevSecOps، مع أساس معرفي في الأمن السيبراني مدعوم بشهادة CompTIA Security+\u200E.",
  },
  {
    en: "Hands-on experience in Linux, Docker, cloud fundamentals, secure application deployment, and CI/CD automation through technical projects and practical labs.",
    ar: "خبرة تطبيقية من خلال المشاريع والمختبرات التقنية في أنظمة Linux وDocker وأساسيات الحوسبة السحابية والنشر الآمن للتطبيقات وأتمتة عمليات CI/CD.",
  },
  {
    en: "Focused on supporting secure and reliable infrastructure, strengthening access controls, reducing security risks and misconfigurations, and automating repetitive operational tasks to improve deployment efficiency and system reliability.",
    ar: "التركيز على دعم البنية التحتية الآمنة والموثوقة، وتعزيز ضوابط الوصول، وتقليل المخاطر الأمنية وأخطاء الإعدادات، وأتمتة المهام التشغيلية المتكررة لتحسين كفاءة النشر وموثوقية الأنظمة.",
  },
];

/* ------------------------------------------------------------------ */
/* Skills                                                              */
/* ------------------------------------------------------------------ */

/** Generic icons for concepts that have no product logo (shown in the site's accent colour). */
export type SkillGlyph = "network" | "key" | "users" | "activity" | "scan" | "file-code" | "workflow" | "shield" | "chart" | "cpu";

export type Skill = { label: MaybeText; logo?: LogoName; glyph?: SkillGlyph };
export type SkillGroup = { id: string; title: Text; layout: "half" | "full"; items: Skill[] };

/**
 * Each entry is backed by a project, lab or certification.
 * AWS is listed as CloudTrail because that is the AWS work on record (log analysis).
 */
export const skillGroups: SkillGroup[] = [
  {
    id: "cloud",
    title: { en: "Cloud & Infrastructure", ar: "السحابة والبنية التحتية" },
    layout: "half",
    items: [
      { label: "AWS CloudTrail", logo: "aws" },
      { label: "Oracle Cloud Infrastructure (OCI)", logo: "oracle" },
      { label: { en: "Cloud Networking", ar: "الشبكات السحابية" }, glyph: "network" },
    ],
  },
  {
    id: "security",
    title: { en: "Security", ar: "الأمن" },
    layout: "half",
    items: [
      { label: { en: "Identity & Access Management (IAM)", ar: "إدارة الهوية والوصول (IAM)" }, glyph: "key" },
      { label: { en: "Role-Based Access Control (RBAC)", ar: "التحكم في الوصول حسب الدور (RBAC)" }, glyph: "users" },
      { label: { en: "Security Monitoring", ar: "المراقبة الأمنية" }, glyph: "activity" },
      { label: { en: "Security Scanning", ar: "الفحص الأمني" }, glyph: "scan" },
    ],
  },
  {
    id: "devops",
    title: { en: "DevOps & CI/CD", ar: "DevOps وCI/CD" },
    layout: "half",
    items: [
      { label: "Docker", logo: "docker" },
      { label: "Docker Compose", logo: "docker" },
      { label: "CI/CD", glyph: "workflow" },
      { label: "Git", logo: "git" },
      { label: "GitLab", logo: "gitlab" },
      { label: "GitHub", logo: "github" },
      { label: "GitLab Runner", logo: "gitlab" },
      { label: "NGINX", logo: "nginx" },
    ],
  },
  {
    id: "linux",
    title: { en: "Linux & Automation", ar: "Linux والأتمتة" },
    layout: "half",
    items: [
      { label: "Linux", logo: "linux" },
      { label: "Bash", logo: "gnubash" },
      { label: { en: "Shell Scripting", ar: "برمجة Shell النصية" }, glyph: "file-code" },
    ],
  },
  {
    id: "programming",
    title: { en: "Programming & Databases", ar: "البرمجة وقواعد البيانات" },
    layout: "full",
    items: [
      { label: "Java", logo: "java" },
      { label: "Python", logo: "python" },
      { label: "JavaScript", logo: "javascript" },
      { label: "PHP", logo: "php" },
      { label: "Flutter", logo: "flutter" },
      { label: "Node.js", logo: "nodedotjs" },
      { label: "MySQL", logo: "mysql" },
    ],
  },
];

export const softSkills = {
  title: { en: "Professional Strengths", ar: "نقاط القوة المهنية" },
  items: [
    { en: "Root Cause Analysis", ar: "تحليل الأسباب الجذرية" },
    { en: "Technical Documentation", ar: "التوثيق التقني" },
    { en: "Ownership & Accountability", ar: "تحمل المسؤولية" },
    { en: "Self-Directed Learning", ar: "التعلم الذاتي" },
    { en: "Risk Awareness", ar: "الوعي بالمخاطر" },
    { en: "Team Leadership", ar: "قيادة الفريق" },
  ] as Text[],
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
  | { kind: "phones"; video: Record<Locale, Preview>; back: StaticImageData; alt: Text }
  | { kind: "laptop"; video: Preview; alt: Text; overlay?: "pipeline" | "hardware" }
  | { kind: "terminal" }
  | { kind: "events" };

export type Project = {
  slug: string;
  title: Text;
  /** A short line above the title: team or attribution. */
  meta: Text;
  description: Text;
  /** A discreet line under the description, e.g. what the preview recording shows. */
  note?: Text;
  tags: string[];
  github?: string;
  visual: ProjectVisual;
};

export const projects: Project[] = [
  {
    slug: "hospital-devsecops",
    title: { en: "HospitalMS DevSecOps Deployment Lab", ar: "معمل DevSecOps لنشر نظام إدارة المستشفى" },
    meta: { en: "Open-source app · deployment and security", ar: "تطبيق مفتوح المصدر · النشر والأمن" },
    description: {
      en: "Containerized and automated the deployment of an existing open-source Laravel hospital system with Docker, NGINX, MySQL and GitLab CI/CD, fixed an admin access-control vulnerability, and reduced production dependency advisories from 122 to 0.",
      ar: "شغّلت نظام مستشفى مفتوح المصدر مبنيًا بـ Laravel في حاويات، وأتمتُّ نشره باستخدام Docker وNGINX وMySQL وGitLab CI/CD، وأصلحت ثغرة في صلاحيات لوحة الإدارة، وخفّضت تنبيهات اعتماديات الإنتاج من 122 إلى صفر.",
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
    meta: { en: "Team project · Team leader", ar: "مشروع جماعي · قائد الفريق" },
    description: {
      en: "A medication tracking and care coordination app with three roles (patients, providers and caregivers) covering daily dose tracking, appointments and missed-dose alerts. Its data access rules are covered by 12 automated tests on a local Supabase stack.",
      ar: "تطبيق لمتابعة الأدوية وتنسيق الرعاية بثلاثة أدوار: المريض ومقدّم الرعاية الصحية والمرافق، ويشمل تسجيل الجرعات اليومية والمواعيد وتنبيهات الجرعات الفائتة. وتغطي 12 حالة اختبار آلية قواعدَ الوصول إلى البيانات على بيئة Supabase محلية.",
    },
    tags: ["Flutter", "Supabase", "PostgreSQL", "Row Level Security"],
    github: "https://github.com/llNawaf/JurahProject",
    visual: {
      kind: "phones",
      // Recorded from the app's web build on a local Supabase stack with demo data.
      video: { en: { src: "jurah-en", poster: jurahEnPoster }, ar: { src: "jurah-ar", poster: jurahArPoster } },
      back: jurahHealth,
      alt: {
        en: "Recording of the Jurah patient app with demo data: today's doses, health, weekly report and appointments",
        ar: "تسجيل لتطبيق جرعة ببيانات تجريبية: جرعات اليوم والصحة والتقرير الأسبوعي والمواعيد",
      },
    },
  },
  {
    slug: "nodejs-deployment",
    title: { en: "Node.js CI/CD Deployment Lab", ar: "معمل نشر Node.js عبر CI/CD" },
    meta: { en: "Tutorial API · deployment and tests", ar: "واجهة من درس تعليمي · النشر والاختبارات" },
    description: {
      en: "Built an automated deployment workflow for a containerized Node.js API with GitLab CI/CD, NGINX and MySQL, with database-aware health checks and six integration tests that run through NGINX.",
      ar: "بنيت مسار نشر آليًا لواجهة Node.js برمجية تعمل في حاويات، باستخدام GitLab CI/CD وNGINX وMySQL، مع فحوص صحة تتحقق من قاعدة البيانات، وستة اختبارات تكامل تمر عبر NGINX.",
    },
    tags: ["Node.js", "Express.js", "Docker", "NGINX", "MySQL", "GitLab CI/CD"],
    github: "https://github.com/llNawaf/nodejs-deployment-lab",
    visual: { kind: "terminal" },
  },
  {
    slug: "cloudtrail-ml",
    title: { en: "AWS CloudTrail Security ML Project", ar: "مشروع تعلّم آلي لأمن سجلات AWS CloudTrail" },
    meta: { en: "Team project · data preparation", ar: "مشروع جماعي · تجهيز البيانات" },
    description: {
      en: "A machine learning workflow that classifies AWS CloudTrail events as normal or attack-related, developed on 4,216 labelled events with a class-balanced logistic regression and evaluated once on a separate test set of 24,087 events.",
      ar: "مسار تعلّم آلي يصنّف أحداث AWS CloudTrail إلى أحداث عادية وأخرى مرتبطة بهجمات، طُوّر على 4,216 حدثًا مصنّفًا باستخدام انحدار لوجستي متوازن الفئات، ثم قُيّم مرة واحدة على مجموعة اختبار مستقلة من 24,087 حدثًا.",
    },
    tags: ["Python", "scikit-learn", "AWS CloudTrail", "Data Analysis"],
    github: "https://github.com/llNawaf/cloudtrail-attack-classification",
    visual: { kind: "events" },
  },
  {
    slug: "smart-iv",
    title: { en: "Smart IV Bag Monitoring System", ar: "نظام مراقبة أكياس المحاليل الوريدية" },
    meta: { en: "Academic prototype · not a medical device", ar: "نموذج أكاديمي · ليس جهازًا طبيًا" },
    description: {
      en: "An IoT prototype with a four-bed monitoring dashboard: one bed reads a real ESP32 weight sensor and drip sensor, three are simulated, and a disconnected sensor is flagged instead of being reported as zero.",
      ar: "نموذج أولي لإنترنت الأشياء بلوحة مراقبة لأربعة أسرّة: سرير يقرأ حساس وزن حقيقيًا متصلًا بـ ESP32 وحساس قطرات، وثلاثة أسرّة محاكاة، ويُعلَّم الحساس المفصول بدل أن تُعرض قراءته صفرًا.",
    },
    note: {
      en: "The preview recording uses simulated data.",
      ar: "يستخدم تسجيل المعاينة بيانات محاكاة.",
    },
    tags: ["ESP32", "HX711", "Arduino", "FastAPI", "React"],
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
