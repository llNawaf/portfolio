/**
 * Words around the mark in the hero (components/hero/stroke-mark.tsx). The sentence beside it is profile.path.
 * The three stages describe how both deployment labs' .gitlab-ci.yml files are written: tests, a secret scan (gitleaks) and a dependency audit first, then
 * images are built and containers replaced, then a request through NGINX that fails the job when nothing answers.
 */
import type { Text } from "./site";

export const pathWords = {
  start: "git push",
};

export const stages: { id: string; name: Text; line: Text }[] = [
  { id: "test", name: { en: "Test", ar: "اختبار" }, line: { en: "The tests run, and secrets and dependencies are scanned.", ar: "تُشغَّل الاختبارات، وتُفحص الأسرار والتبعيات." } },
  { id: "deploy", name: { en: "Deploy", ar: "نشر" }, line: { en: "Docker images are built and the containers replaced.", ar: "تُبنى صور Docker وتُستبدل الحاويات." } },
  { id: "verify", name: { en: "Verify", ar: "تحقق" }, line: { en: "The service has to answer through NGINX, or the job fails.", ar: "على الخدمة أن تستجيب عبر NGINX، وإلا فشلت المهمة." } },
];

/** The label where the path ends. */
export const pathLabels = {
  running: { en: "Running service", ar: "خدمة تعمل" },
} satisfies Record<string, Text>;
