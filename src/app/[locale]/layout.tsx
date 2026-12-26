import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { Playfair_Display, Plus_Jakarta_Sans, Readex_Pro } from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { Providers } from "@/components/providers";
import { Splash, SPLASH_SCRIPT } from "@/components/splash";
import { pick, profile, type Locale } from "@/content/site";
import { routing } from "@/i18n/routing";
import { attributes, SHIPPED } from "@/design/config";
import { siteUrl } from "@/lib/site-url";
import "../globals.css";

// All families are downloaded at build time and served from this site (SIL Open Font License).
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});
// English headings only, so it is not loaded on the Arabic page.
const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});
// Arabic: Readex Pro (SIL Open Font License), a variable font, so one file covers every weight.
// It leads the font stack on the Arabic page, so technical terms there are set in Readex Pro too.
const readex = Readex_Pro({
  subsets: ["arabic"],
  variable: "--font-readex",
  display: "swap",
  // The layout is shared by both locales, so a preload here would make the English page
  // download Arabic files it never uses.
  preload: false,
});

// Only /en and /ar exist; any other first segment is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F4EFE6" },
    { media: "(prefers-color-scheme: dark)", color: "#0D1A1C" },
  ],
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: requested } = await params;
  const locale: Locale = requested === "ar" ? "ar" : "en";
  const title = `${pick(profile.name, locale)} | ${profile.title[locale].join("")}`;
  const description = pick(profile.description, locale);
  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    authors: [{ name: profile.name.en }],
    alternates: { canonical: `/${locale}`, languages: { en: "/en", ar: "/ar", "x-default": "/en" } },
    openGraph: {
      type: "profile",
      title,
      description,
      url: `/${locale}`,
      siteName: pick(profile.name, locale),
      locale: locale === "ar" ? "ar_SA" : "en_US",
      alternateLocale: locale === "ar" ? "en_US" : "ar_SA",
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const fonts = [jakarta.variable];
  fonts.push(locale === "ar" ? readex.variable : playfair.variable);

  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} className={fonts.join(" ")} {...attributes(SHIPPED)} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: SPLASH_SCRIPT }} />
      </head>
      <body className="min-h-dvh overflow-x-clip">
        <Splash />
        <noscript>
          <style>{"[data-reveal],.soft-list li{opacity:1!important;transform:none!important;translate:none!important;clip-path:none!important;filter:none!important}"}</style>
        </noscript>
        <NextIntlClientProvider>
          <Providers>
            {children}
          </Providers>
        </NextIntlClientProvider>
        {/* Page views only, without cookies, seen in the Vercel dashboard. Local builds and previews are not counted. */}
        {process.env.VERCEL_ENV === "production" ? <Analytics /> : null}
      </body>
    </html>
  );
}
