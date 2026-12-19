/**
 * All portfolio content lives here, in English and Arabic.
 * Edit this file to change text, reorder projects or add a certificate.
 * Short interface words (buttons, menu) are in messages/en.json and messages/ar.json.
 */
import type { StaticImageData } from "next/image";
import comptiaCertificate from "@/assets/certificates/comptia-security-plus.png";
import oracleCertificate from "@/assets/certificates/oracle-oci-foundations.jpg";
import ibmCertificate from "@/assets/certificates/ibm-lifelong-professional-skills.jpg";
import hmsPatients from "@/assets/projects/hms-patients.png";
import ivWard from "@/assets/projects/iv-ward.png";
import jurahHealth from "@/assets/projects/jurah-health.png";
import jurahHomeAr from "@/assets/projects/jurah-home-ar.png";
import jurahHomeEn from "@/assets/projects/jurah-home-en.png";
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

/** Generic icons for skills that have no product logo. */
export type SkillGlyph = "network" | "key" | "users" | "activity" | "scan" | "file-code";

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
      { label: "Oracle Cloud Infrastructure", logo: "oracle" },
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
      { label: "Git", logo: "git" },
      { label: "GitLab CI/CD", logo: "gitlab" },
      { label: "GitLab Runner", logo: "gitlab" },
      { label: "GitHub", logo: "github" },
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
      { label: "Python", logo: "python" },
      { label: "JavaScript", logo: "javascript" },
      { label: "Node.js", logo: "nodedotjs" },
      { label: "Flutter", logo: "flutter" },
      { label: "FastAPI", logo: "fastapi" },
      { label: "MySQL", logo: "mysql" },
      { label: "PostgreSQL", logo: "postgresql" },
      { label: "Supabase", logo: "supabase" },
    ],
  },
];

export const softSkills = {
  title: { en: "Soft Skills", ar: "المهارات الشخصية" },
  items: [
    { en: "Problem Solving", ar: "حل المشكلات" },
    { en: "Analytical Thinking", ar: "التفكير التحليلي" },
    { en: "Team Collaboration", ar: "العمل الجماعي" },
    { en: "Technical Communication", ar: "التواصل التقني" },
    { en: "Team Leadership", ar: "قيادة الفريق" },
  ] as Text[],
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

export type ProjectVisual =
  | { kind: "phones"; images: Record<Locale, StaticImageData[]>; alt: Text }
  | { kind: "laptop"; image: StaticImageData; alt: Text; badge?: Text; overlay?: "pipeline" | "hardware" }
  | { kind: "terminal" }
  | { kind: "events" };

export type Project = {
  slug: string;
  title: Text;
  /** A short line above the title: team or attribution. */
  meta: Text;
  description: Text;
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
      image: hmsPatients,
      alt: { en: "Patients page of the deployed hospital app, synthetic data", ar: "صفحة المرضى في التطبيق المنشور ببيانات وهمية" },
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
      images: { en: [jurahHomeEn, jurahHealth], ar: [jurahHomeAr, jurahHealth] },
      alt: { en: "Jurah patient screens with demo data", ar: "شاشات المريض في تطبيق جرعة ببيانات تجريبية" },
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
    tags: ["ESP32", "HX711", "Arduino", "FastAPI", "React"],
    visual: {
      kind: "laptop",
      image: ivWard,
      alt: { en: "Ward dashboard in simulation mode", ar: "لوحة الأسرّة في وضع المحاكاة" },
      badge: { en: "Simulation mode", ar: "وضع المحاكاة" },
      overlay: "hardware",
    },
  },
];

/** Shown in the Node.js lab card. Taken from the project's README. */
export const terminalLines: { kind: "cmd" | "out" | "ok" | "warn"; text: string }[] = [
  { kind: "cmd", text: "curl -i localhost:8082/health" },
  { kind: "ok", text: "HTTP/1.1 200 OK" },
  { kind: "out", text: '{"status":"ok","database":"up"}' },
  { kind: "cmd", text: "docker compose stop db" },
  { kind: "cmd", text: "curl -i localhost:8082/health" },
  { kind: "warn", text: "HTTP/1.1 503 Service Unavailable" },
  { kind: "out", text: '{"status":"error","database":"down"}' },
  { kind: "cmd", text: "docker compose --profile test run --rm test" },
  { kind: "ok", text: "# pass 6   # fail 0" },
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
