/**
 * All portfolio content lives here, in English and Arabic.
 * Edit this file to change text, reorder projects or add a certificate.
 * Short interface words (buttons, menu) are in messages/en.json and messages/ar.json.
 */
import type { StaticImageData } from "next/image";
import jurahHomeEn from "@/assets/projects/jurah-home-en.png";
import jurahHomeAr from "@/assets/projects/jurah-home-ar.png";
import jurahHealth from "@/assets/projects/jurah-health.png";
import hmsPatients from "@/assets/projects/hms-patients.png";
import ivWard from "@/assets/projects/iv-ward.png";

export type Locale = "en" | "ar";
export type Text = { en: string; ar: string };
/** Plain strings are the same in both languages (product names, for example). */
export type MaybeText = Text | string;

export const pick = (value: MaybeText, locale: Locale) =>
  typeof value === "string" ? value : value[locale];

/* ------------------------------------------------------------------ */
/* Profile                                                             */
/* ------------------------------------------------------------------ */

export const profile = {
  name: { en: "Nawaf Almatrafi", ar: "نواف المطرفي" },
  title: {
    en: "IT Student | Cloud Security & DevSecOps",
    ar: "طالب تقنية معلومات | أمن السحابة وDevSecOps",
  },
  tagline: {
    en: "Aspiring Cloud Security and DevSecOps Engineer building practical skills in cloud, Linux, Docker, automation, and secure infrastructure.",
    ar: "أطمح إلى العمل مهندسًا في أمن السحابة وDevSecOps، وأبني مهارات عملية في الحوسبة السحابية وLinux وDocker والأتمتة والبنية التحتية الآمنة.",
  },
  intro: {
    en: "I put applications in containers behind NGINX and build GitLab pipelines that test, scan and deploy them. I'm looking for a co-op placement where I can do this work on real infrastructure.",
    ar: "أشغّل التطبيقات في حاويات خلف NGINX، وأبني مسارات GitLab تختبرها وتفحصها ثم تنشرها. وأبحث عن تدريب تعاوني أمارس فيه هذا العمل على بنية تحتية حقيقية.",
  },
  availability: {
    en: "Open to co-op and internship opportunities",
    ar: "متاح للتدريب التعاوني والتدريب الصيفي",
  },
  location: { en: "Saudi Arabia", ar: "المملكة العربية السعودية" },
  email: "nawafalmutrafi0@gmail.com",
  links: {
    linkedin: "https://www.linkedin.com/in/nawaf-almatrafi-35737a411/",
    github: "https://github.com/llNawaf",
    gitlab: "https://gitlab.com/llNawaf",
  },
  /** Put a PDF in /public and set its path here (for example "/resume.pdf") to show the button. */
  resumeUrl: "",
  glance: [
    {
      label: { en: "Studying", ar: "أدرس" },
      value: {
        en: "Information Technology, Islamic University of Madinah",
        ar: "تقنية المعلومات، الجامعة الإسلامية بالمدينة المنورة",
      },
    },
    { label: { en: "Expected graduation", ar: "التخرج المتوقع" }, value: "2027" },
    {
      label: { en: "Certified", ar: "الشهادات" },
      value: "CompTIA Security+ · OCI Foundations Associate",
    },
    {
      label: { en: "Looking for", ar: "أبحث عن" },
      value: {
        en: "Co-op training in cloud, DevOps or cloud security",
        ar: "تدريب تعاوني في السحابة أو DevOps أو أمن السحابة",
      },
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Section headings                                                    */
/* ------------------------------------------------------------------ */

export const sections = {
  about: {
    eyebrow: { en: "About", ar: "نبذة" },
    title: {
      en: "Learning by deploying, breaking and fixing real systems.",
      ar: "أتعلّم بنشر أنظمة حقيقية، ثم تتبّع أعطالها وإصلاحها.",
    },
  },
  focus: {
    eyebrow: { en: "What I do", ar: "ما أعمل عليه" },
    title: { en: "Four areas I focus on", ar: "أربعة مجالات أركّز عليها" },
  },
  skills: {
    eyebrow: { en: "Skills & tools", ar: "المهارات والأدوات" },
    title: {
      en: "What I've used in coursework, labs and projects",
      ar: "ما استخدمته في المقررات والمعامل والمشاريع",
    },
  },
  certifications: {
    eyebrow: { en: "Certifications", ar: "الشهادات" },
    title: { en: "Verified credentials", ar: "شهادات معتمدة" },
    lead: {
      en: "Both were earned in 2026. Learning paths and courses in progress are listed separately when added.",
      ar: "حصلت على الشهادتين عام 2026. وتُعرض مسارات التعلّم والدورات الجارية في قسم مستقل عند إضافتها.",
    },
  },
  projects: {
    eyebrow: { en: "Selected projects", ar: "مشاريع مختارة" },
    title: { en: "Work I can walk you through", ar: "أعمال أستطيع شرحها بالتفصيل" },
    lead: {
      en: "Each one says what it does, what I worked on, and where its limits are.",
      ar: "لكل مشروع وصف لما يفعله، وما عملت عليه فيه، وأين تقف حدوده.",
    },
  },
  experience: {
    eyebrow: { en: "Practical experience", ar: "الخبرة العملية" },
    title: { en: "Labs and applied learning", ar: "معامل وتطبيق عملي" },
    lead: {
      en: "I haven't held a professional role yet. This is the hands-on work I've done so far.",
      ar: "لم أعمل في وظيفة رسمية بعد، وهذا ما أنجزته من عمل تطبيقي حتى الآن.",
    },
  },
  education: {
    eyebrow: { en: "Education", ar: "التعليم" },
    title: { en: "Where I'm studying", ar: "أين أدرس" },
  },
  contact: {
    eyebrow: { en: "Contact", ar: "تواصل" },
    title: { en: "Let's talk.", ar: "لنتحدّث." },
    lead: {
      en: "I'm looking for co-op and internship opportunities in cloud, DevOps and cloud security. Email or LinkedIn is the quickest way to reach me.",
      ar: "أبحث عن فرص تدريب تعاوني وتدريب صيفي في السحابة وDevOps وأمن السحابة. أسرع طريقة للتواصل معي البريد الإلكتروني أو LinkedIn.",
    },
  },
};

/* ------------------------------------------------------------------ */
/* About                                                               */
/* ------------------------------------------------------------------ */

export const about = {
  paragraphs: [
    {
      en: "I'm an Information Technology student at the Islamic University of Madinah, focused on cloud security, DevSecOps and cloud infrastructure.",
      ar: "أدرس تقنية المعلومات في الجامعة الإسلامية بالمدينة المنورة، وأركّز على أمن السحابة وDevSecOps والبنية التحتية السحابية.",
    },
    {
      en: "Most of what I know comes from building things and fixing them when they break: deploying applications with Docker and NGINX, writing CI/CD pipelines for a self-hosted GitLab runner, and tracing failures back to their cause. Coursework, labs and self-study cover the theory.",
      ar: "تعلّمت أغلب ما أعرفه بالتطبيق: نشر التطبيقات باستخدام Docker وNGINX، وكتابة مسارات CI/CD تعمل على GitLab Runner مستضاف ذاتيًا، وتتبّع الأعطال حتى أصل إلى سببها. أما الجانب النظري فتغطيه المقررات والمعامل والتعلّم الذاتي.",
    },
    {
      en: "I'm looking for a co-op or internship in cloud, DevOps or cloud security, where I can learn from experienced engineers and take on real tasks.",
      ar: "أبحث عن تدريب تعاوني أو صيفي في السحابة أو DevOps أو أمن السحابة، أتعلّم فيه من مهندسين ذوي خبرة وأتولّى مهام حقيقية.",
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Focus areas                                                         */
/* ------------------------------------------------------------------ */

export type FocusIcon = "shield" | "workflow" | "server" | "terminal";

export const focus: { icon: FocusIcon; title: MaybeText; body: Text }[] = [
  {
    icon: "shield",
    title: { en: "Cloud Security", ar: "أمن السحابة" },
    body: {
      en: "Access control, least privilege, and keeping secrets out of code and container images.",
      ar: "التحكم في الوصول، ومبدأ أقل صلاحية، وإبقاء الأسرار خارج الكود وصور الحاويات.",
    },
  },
  {
    icon: "workflow",
    title: "DevSecOps",
    body: {
      en: "Security checks inside the pipeline: secret scanning, dependency audits, and tests that stop a bad deploy.",
      ar: "فحوص أمنية داخل مسار النشر: كشف الأسرار المسرّبة، وتدقيق الاعتماديات، واختبارات توقف النشر الخاطئ.",
    },
  },
  {
    icon: "server",
    title: { en: "Cloud Infrastructure", ar: "البنية التحتية السحابية" },
    body: {
      en: "Containerised services, reverse proxies, networking, and health checks that show whether a system really works.",
      ar: "خدمات في حاويات، وخوادم وسيطة عكسية، وشبكات، وفحوص صحة تبيّن هل يعمل النظام فعلًا.",
    },
  },
  {
    icon: "terminal",
    title: { en: "Automation & Linux", ar: "الأتمتة وLinux" },
    body: {
      en: "Linux, Bash and repeatable scripts, so the same steps run the same way every time.",
      ar: "Linux وBash وسكربتات قابلة للتكرار، لتُنفَّذ الخطوات نفسها بالطريقة نفسها في كل مرة.",
    },
  },
];

/* ------------------------------------------------------------------ */
/* Skills                                                              */
/* ------------------------------------------------------------------ */

export type SkillIcon = "cloud" | "lock" | "branch" | "terminal" | "code" | "wrench";

export const skills: { icon: SkillIcon; title: Text; items: MaybeText[] }[] = [
  {
    icon: "cloud",
    title: { en: "Cloud & Infrastructure", ar: "السحابة والبنية التحتية" },
    items: [
      "AWS",
      "Azure",
      "Oracle Cloud Infrastructure (OCI)",
      { en: "Networking Fundamentals", ar: "أساسيات الشبكات" },
      "IAM",
      { en: "Cloud Architecture Fundamentals", ar: "أساسيات معمارية السحابة" },
    ],
  },
  {
    icon: "lock",
    title: { en: "Security", ar: "الأمن" },
    items: [
      { en: "Cloud Security", ar: "أمن السحابة" },
      { en: "Security Monitoring", ar: "المراقبة الأمنية" },
      { en: "Access Control", ar: "التحكم في الوصول" },
      { en: "Risk Reduction", ar: "الحد من المخاطر" },
      { en: "Security Best Practices", ar: "الممارسات الأمنية الموصى بها" },
      "CompTIA Security+",
    ],
  },
  {
    icon: "branch",
    title: { en: "DevOps & CI/CD", ar: "DevOps وCI/CD" },
    items: [
      "Docker",
      "Git",
      "GitHub",
      "GitLab",
      "GitLab CI/CD",
      { en: "CI/CD Pipelines", ar: "مسارات CI/CD" },
      "Nginx",
    ],
  },
  {
    icon: "terminal",
    title: { en: "Operating Systems & Scripting", ar: "أنظمة التشغيل والبرمجة النصية" },
    items: [
      "Linux",
      "Bash",
      { en: "Command Line", ar: "سطر الأوامر" },
      { en: "Automation", ar: "الأتمتة" },
      { en: "Scripting", ar: "البرمجة النصية" },
    ],
  },
  {
    icon: "code",
    title: { en: "Development & Databases", ar: "التطوير وقواعد البيانات" },
    items: ["Python", "Flutter", "Supabase", "MySQL", "Node.js", "Express", "FastAPI", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    icon: "wrench",
    title: { en: "Collaboration & Productivity", ar: "أدوات العمل والإنتاجية" },
    items: ["VS Code", "Docker Desktop", "Android Studio", "Xcode", "Power BI"],
  },
];

/* ------------------------------------------------------------------ */
/* Certifications                                                      */
/* ------------------------------------------------------------------ */

export type Certification = {
  name: MaybeText;
  issuer: string;
  /** Short text shown inside the seal. */
  seal: string;
  /** Text that runs around the seal, Latin capitals. */
  ring: string;
  details: { label: Text; value: MaybeText }[];
  /** Public verification page, if one exists. */
  credentialUrl?: string;
  /** Shown instead of the button when there is no public link. */
  note?: Text;
};

export const certifications: Certification[] = [
  {
    name: "CompTIA Security+",
    issuer: "CompTIA",
    seal: "Security+",
    ring: "COMPTIA · CERTIFIED · SY0-701 · ",
    details: [
      { label: { en: "Exam", ar: "الاختبار" }, value: "SY0-701" },
      { label: { en: "Certified", ar: "تاريخ الحصول" }, value: { en: "September 2026", ar: "سبتمبر 2026" } },
      { label: { en: "Valid through", ar: "صالحة حتى" }, value: { en: "September 2029", ar: "سبتمبر 2029" } },
    ],
    note: { en: "Verification code available on request", ar: "رمز التحقق متاح عند الطلب" },
  },
  {
    name: "Oracle Cloud Infrastructure Certified Foundations Associate",
    issuer: "Oracle",
    seal: "OCI",
    ring: "ORACLE · CERTIFIED · FOUNDATIONS · ",
    details: [
      { label: { en: "Level", ar: "المستوى" }, value: { en: "Foundations Associate", ar: "Foundations Associate (المستوى التأسيسي)" } },
      { label: { en: "Certified", ar: "سنة الحصول" }, value: "2026" },
    ],
    credentialUrl:
      "https://catalog-education.oracle.com/ords/certview/sharebadge?id=9be57afd92ff9dca10a01ee25c1ed4a925c286ed080d8f89f09b1edc1f0070c5",
  },
];

/**
 * Courses and learning paths that are not certifications.
 * Example:
 * { name: "Cloud Computing Fundamentals", issuer: "IBM SkillsBuild", status: "completed", year: "2026" }
 */
export const learning: { name: MaybeText; issuer: string; status: "completed" | "in-progress"; year?: string }[] = [];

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
  summary: Text;
  outcome: Text;
  role?: Text;
  note?: Text;
  tags: string[];
  github?: string;
  visual: ProjectVisual;
};

export const projects: Project[] = [
  {
    slug: "jurah",
    title: { en: "Jurah — Medication Tracking App", ar: "جرعة — تطبيق متابعة الأدوية" },
    summary: {
      en: "A Flutter and Supabase mobile app for medication tracking and care coordination. Patients, providers and caregivers each have their own role, with medication plans, daily dose tracking, appointments, weekly summaries and alerts for missed doses.",
      ar: "تطبيق جوال مبني بـ Flutter وSupabase لمتابعة الأدوية وتنسيق الرعاية. لكل من المريض ومقدّم الرعاية الصحية والمرافق دوره الخاص، ويشمل خطط الأدوية، وتسجيل الجرعات اليومية، والمواعيد، وملخصًا أسبوعيًا، وتنبيهات عند فوات الجرعات.",
    },
    outcome: {
      en: "Who can see whose health data is enforced in the database with row level security, and checked by 12 automated tests on a local stack.",
      ar: "صلاحية الاطلاع على البيانات الصحية تفرضها قاعدة البيانات نفسها عبر Row Level Security، وتتحقق منها 12 حالة اختبار آلية على بيئة محلية.",
    },
    role: { en: "Team leader · two-person team", ar: "قائد الفريق · فريق من شخصين" },
    tags: ["Flutter", "Supabase", "PostgreSQL", "Row Level Security"],
    github: "https://github.com/llNawaf/JurahProject",
    visual: {
      kind: "phones",
      images: { en: [jurahHomeEn, jurahHealth], ar: [jurahHomeAr, jurahHealth] },
      alt: { en: "Jurah patient screens with demo data", ar: "شاشات المريض في تطبيق جرعة ببيانات تجريبية" },
    },
  },
  {
    slug: "hospital-devsecops",
    title: { en: "HospitalMS DevSecOps Deployment Lab", ar: "معمل DevSecOps لنشر نظام إدارة المستشفى" },
    summary: {
      en: "A hands-on lab that containerises and deploys a Laravel hospital management system with Docker, NGINX, MySQL and GitLab CI/CD.",
      ar: "معمل تطبيقي لتشغيل نظام إدارة مستشفى مبني بـ Laravel في حاويات ونشره باستخدام Docker وNGINX وMySQL وGitLab CI/CD.",
    },
    outcome: {
      en: "Closed an admin access-control hole, upgraded the app from Laravel 8 to 13, and brought the production dependency audit from 39 advisories to none.",
      ar: "أغلقت ثغرة في صلاحيات لوحة الإدارة، ورقّيت التطبيق من Laravel 8 إلى 13، فانخفضت تنبيهات تدقيق اعتماديات الإنتاج من 39 إلى صفر.",
    },
    note: {
      en: "Built around an existing open-source application; the deployment and security work is mine.",
      ar: "مبني على تطبيق مفتوح المصدر قائم، وعملي فيه هو النشر والأمن.",
    },
    tags: ["Docker", "Nginx", "MySQL", "GitLab CI/CD", "Laravel", "Linux"],
    github: "https://github.com/llNawaf/hospital-management-devsecops-lab",
    visual: {
      kind: "laptop",
      image: hmsPatients,
      alt: { en: "Patients page of the deployed hospital app, synthetic data", ar: "صفحة المرضى في التطبيق المنشور ببيانات وهمية" },
      overlay: "pipeline",
    },
  },
  {
    slug: "nodejs-deployment",
    title: { en: "Node.js CI/CD Deployment Lab", ar: "معمل نشر Node.js عبر CI/CD" },
    summary: {
      en: "A Node.js and Express API deployed as containers behind NGINX with MySQL, and delivered by a GitLab CI/CD pipeline on a self-hosted runner.",
      ar: "واجهة برمجية مبنية بـ Node.js وExpress، تعمل في حاويات خلف NGINX مع MySQL، وتُنشر عبر مسار GitLab CI/CD على Runner مستضاف ذاتيًا.",
    },
    outcome: {
      en: "A deploy only finishes when the app passes a health check that queries the database, and integration tests run through NGINX against a real MySQL.",
      ar: "لا يكتمل النشر إلا إذا نجح فحص صحة يستعلم من قاعدة البيانات، وتمر اختبارات التكامل عبر NGINX على قاعدة MySQL حقيقية.",
    },
    note: {
      en: "The API comes from a public tutorial; the containers, pipeline, tests and fixes are mine.",
      ar: "الواجهة البرمجية مأخوذة من درس تعليمي منشور، وعملي فيها الحاويات ومسار النشر والاختبارات والإصلاحات.",
    },
    tags: ["Node.js", "Express", "Docker", "Nginx", "MySQL", "GitLab CI/CD"],
    github: "https://github.com/llNawaf/nodejs-deployment-lab",
    visual: { kind: "terminal" },
  },
  {
    slug: "smart-iv",
    title: { en: "Smart IV Bag Monitoring System", ar: "نظام مراقبة أكياس المحاليل الوريدية" },
    summary: {
      en: "An IoT prototype that reads an IV bag's weight with an ESP32, a load cell and an HX711, counts drips with a second sensor, and shows each bed's status on a monitoring dashboard.",
      ar: "نموذج أولي لإنترنت الأشياء يقيس وزن كيس المحلول عبر ESP32 وحساس وزن وHX711، ويعدّ القطرات بحساس ثانٍ، ويعرض حالة كل سرير في لوحة مراقبة.",
    },
    outcome: {
      en: "The backend makes every status decision and never turns missing data into zero: a disconnected sensor shows as disconnected.",
      ar: "الخادم وحده يقرر حالة كل سرير، ولا يحوّل البيانات المفقودة إلى صفر، فالحساس المفصول يظهر مفصولًا.",
    },
    note: {
      en: "Academic prototype, not a medical device. The screenshot is from simulation mode.",
      ar: "نموذج أكاديمي وليس جهازًا طبيًا. الصورة من وضع المحاكاة.",
    },
    tags: ["ESP32", "HX711", "IoT", "FastAPI", "React", "Monitoring"],
    visual: {
      kind: "laptop",
      image: ivWard,
      alt: { en: "Ward dashboard in simulation mode", ar: "لوحة الأسرّة في وضع المحاكاة" },
      badge: { en: "Simulation mode", ar: "وضع المحاكاة" },
      overlay: "hardware",
    },
  },
  {
    slug: "cloudtrail-ml",
    title: { en: "AWS CloudTrail Security ML Project", ar: "مشروع تعلّم آلي لأمن سجلات AWS CloudTrail" },
    summary: {
      en: "A team machine learning project that classifies AWS CloudTrail events as normal or attack-related, using Python and scikit-learn.",
      ar: "مشروع تعلّم آلي جماعي يصنّف أحداث AWS CloudTrail إلى أحداث عادية وأخرى مرتبطة بهجمات، باستخدام Python وscikit-learn.",
    },
    outcome: {
      en: "Follow-up experiments showed why strong validation results did not carry over to attack types that were missing from the training data.",
      ar: "بيّنت تجارب لاحقة لماذا لم تنتقل النتائج الجيدة في التحقق إلى أنواع الهجمات التي غابت عن بيانات التدريب.",
    },
    role: {
      en: "Team of three · data preparation and feature engineering",
      ar: "فريق من ثلاثة · تجهيز البيانات واختيار الخصائص",
    },
    tags: ["Python", "scikit-learn", "AWS CloudTrail", "Data Analysis"],
    github: "https://github.com/llNawaf/cloudtrail-attack-classification",
    visual: { kind: "events" },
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

/* ------------------------------------------------------------------ */
/* Practical experience                                                */
/* ------------------------------------------------------------------ */

export const experience: { label: Text; title: Text; body: Text; tags: string[] }[] = [
  {
    label: { en: "Self-directed labs · 2026", ar: "معامل ذاتية · 2026" },
    title: { en: "DevSecOps deployment labs", ar: "معامل نشر DevSecOps" },
    body: {
      en: "Containerised two existing applications, Laravel and Node.js, and deployed them through GitLab CI/CD on a self-hosted runner. Deploys check their configuration first and only finish once health checks pass.",
      ar: "شغّلت تطبيقين قائمين، أحدهما بـ Laravel والآخر بـ Node.js، في حاويات، ونشرتهما عبر GitLab CI/CD على Runner مستضاف ذاتيًا. يتحقق النشر من الإعدادات أولًا، ولا يكتمل إلا بعد نجاح فحوص الصحة.",
    },
    tags: ["Docker Compose", "GitLab Runner", "Nginx"],
  },
  {
    label: { en: "Security practice", ar: "تطبيق أمني" },
    title: { en: "Security inside the pipeline", ar: "الأمن داخل مسار النشر" },
    body: {
      en: "Added secret scanning with gitleaks, dependency audits and access-control tests, and fixed an admin panel that any signed-in user could open.",
      ar: "أضفت فحص الأسرار باستخدام gitleaks، وتدقيق الاعتماديات، واختبارات للتحكم في الوصول، وأصلحت لوحة إدارة كان بإمكان أي مستخدم مسجّل فتحها.",
    },
    tags: ["gitleaks", "composer audit", "npm audit", "RBAC"],
  },
  {
    label: { en: "Troubleshooting", ar: "حل المشكلات" },
    title: { en: "Linux and Docker troubleshooting", ar: "تشخيص أعطال Linux وDocker" },
    body: {
      en: "Tracked down failures that only appeared on Linux or inside containers: case-sensitive file names, service start-up order, and a database health check that reported ready too early.",
      ar: "تتبّعت أعطالًا لم تظهر إلا على Linux أو داخل الحاويات: أسماء ملفات حساسة لحالة الأحرف، وترتيب تشغيل الخدمات، وفحص صحة لقاعدة البيانات كان يعلن جاهزيتها قبل الأوان.",
    },
    tags: ["Linux", "Docker networking", "Health checks"],
  },
  {
    label: { en: "Teamwork", ar: "عمل جماعي" },
    title: { en: "Team and course projects", ar: "مشاريع جماعية وأكاديمية" },
    body: {
      en: "Led the team behind Jurah, worked in a three-person group on CloudTrail attack classification, and took part in the Amad hackathon (Tuwaiq Academy and Alinma Bank) with a team of three.",
      ar: "قدت فريق تطبيق «جرعة»، وعملت ضمن مجموعة من ثلاثة على تصنيف هجمات CloudTrail، وشاركت مع فريق من ثلاثة في هاكاثون «أمد» من أكاديمية طويق ومصرف الإنماء.",
    },
    tags: ["Team leadership", "Hackathon"],
  },
];

/* ------------------------------------------------------------------ */
/* Education                                                           */
/* ------------------------------------------------------------------ */

export const education = {
  degree: { en: "Bachelor's degree in Information Technology", ar: "بكالوريوس تقنية المعلومات" },
  school: { en: "Islamic University of Madinah", ar: "الجامعة الإسلامية بالمدينة المنورة" },
  status: { en: "Student · expected graduation 2027", ar: "طالب · التخرج المتوقع 2027" },
  focusTitle: { en: "Current focus", ar: "التركيز الحالي" },
  focus: [
    { en: "Cloud", ar: "الحوسبة السحابية" },
    { en: "Security", ar: "الأمن" },
    { en: "Data", ar: "البيانات" },
    { en: "Application development", ar: "تطوير التطبيقات" },
    { en: "Systems", ar: "الأنظمة" },
  ] as Text[],
  coursesTitle: { en: "Course projects", ar: "مشاريع المقررات" },
  courses: [
    { en: "Machine learning: CloudTrail attack classification", ar: "تعلّم الآلة: تصنيف هجمات CloudTrail" },
    { en: "Internet of Things: smart IV bag monitoring", ar: "إنترنت الأشياء: مراقبة أكياس المحاليل" },
    { en: "Human–computer interaction: an accessible digital safety guide", ar: "التفاعل بين الإنسان والحاسب: دليل للسلامة الرقمية سهل الاستخدام" },
    { en: "Object-oriented programming: school management in Java", ar: "البرمجة الكائنية: نظام إدارة مدرسة بلغة Java" },
  ] as Text[],
};
