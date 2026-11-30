import type { Metadata } from "next";
import { Noto_Sans_Arabic, Outfit, Source_Sans_3 } from "next/font/google";
import { LocaleAnnouncer } from "@/components/a11y/LocaleAnnouncer";
import { SkipLink } from "@/components/a11y/SkipLink";
import { JsonLd } from "@/components/JsonLd";
import { I18nProvider } from "@/lib/i18n/context";
import { localeBootstrapScript } from "@/lib/i18n/bootstrap-script";
import { seoKeywords, site } from "@/lib/content";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://portfolio-waseem.vercel.app";

const display = Outfit({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const body = Source_Sans_3({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const bodyAr = Noto_Sans_Arabic({
  variable: "--font-body-ar",
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: site.title,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: `${site.name} Portfolio`,
  keywords: [...seoKeywords],
  authors: [{ name: site.name, url: siteUrl }],
  creator: site.name,
  publisher: site.name,
  category: "technology",
  alternates: {
    canonical: "/",
    languages: {
      en: siteUrl,
      ar: siteUrl,
      "x-default": siteUrl,
    },
  },
  openGraph: {
    title: site.title,
    description: site.description,
    url: siteUrl,
    siteName: `${site.name} | Full Stack & Frontend Engineer Gulf`,
    locale: "en_AE",
    alternateLocale: ["ar_AE"],
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${display.variable} ${body.variable} ${bodyAr.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: localeBootstrapScript }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans">
        <I18nProvider>
          <SkipLink />
          <LocaleAnnouncer />
          <JsonLd />
          {children}
        </I18nProvider>
      </body>
    </html>
  );
}