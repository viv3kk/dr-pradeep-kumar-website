/* Root layout. It lives under `[locale]` so the locale comes from the URL
   segment instead of the request, which lets every page be prerendered. */
import type { Metadata, Viewport } from "next";
import { Fraunces, DM_Sans, Noto_Sans_Devanagari } from "next/font/google";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { setRequestLocale, getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { RevealController } from "@/components/RevealController";
import { SITE_URL } from "@/lib/seo";
import "../globals.css";

/* ── Fonts ────────────────────────────────────────────────── */
const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  style: ["normal", "italic"],
  display: "swap",
  axes: ["opsz"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  variable: "--font-noto-hi",
  display: "swap",
  preload: false, // only Hindi pages need it
});

/* ── Base metadata ────────────────────────────────────────── */
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Dr. Pradeep Kumar — Neurologist | Lucknow & Kanpur",
    template: "%s | Dr. Pradeep Kumar Neurology",
  },
  description:
    "Dr. Pradeep Kumar, MBBS MD DM (Neurology) — Director, Neurology at Paras Health Kanpur. Consulting at Equinox Neuro & Medicentrum, Lucknow. Expert in Epilepsy, Migraine, Stroke, Parkinson's. Book online.",
  keywords: [
    "neurologist Lucknow",
    "neurologist Kanpur",
    "Dr Pradeep Kumar neurologist",
    "epilepsy specialist Lucknow",
    "migraine doctor Lucknow",
    "stroke specialist UP",
    "Paras Health Kanpur neurology",
    "Equinox Neuro Clinic Gomti Nagar",
    "Medicentrum SGPGI Lucknow",
    "DM neurology RMLIMS",
  ],
  authors: [{ name: "Dr. Pradeep Kumar" }],
  openGraph: {
    type: "website",
    siteName: "Dr. Pradeep Kumar Neurology",
    title: "Dr. Pradeep Kumar — Neurologist | Lucknow & Kanpur",
    description:
      "Compassionate, expert neurology care in Lucknow and Kanpur. Book your appointment today.",
  },
  twitter: { card: "summary_large_image" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

/* ── JSON-LD ──────────────────────────────────────────────── */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Physician",
  name: "Dr. Pradeep Kumar",
  description:
    "Director — Neurology at Paras Health Kanpur. DM Neurology (RMLIMS), MD Medicine (KGMU). Treats stroke, epilepsy, migraine, Parkinson's, dementia, neuropathy and spine disorders.",
  medicalSpecialty: "Neurology",
  telephone: "+91-9793440057",
  email: "equinoxneuro.drpradeep@gmail.com",
  identifier: "UPMC-61202",
  alumniOf: [
    {
      "@type": "EducationalOrganization",
      name: "Motilal Nehru Medical College (MLNMC), Prayagraj",
    },
    {
      "@type": "EducationalOrganization",
      name: "King George's Medical University (KGMU), Lucknow",
    },
    {
      "@type": "EducationalOrganization",
      name: "Dr. Ram Manohar Lohia Institute of Medical Sciences (RMLIMS), Lucknow",
    },
  ],
  memberOf: [
    { "@type": "Organization", name: "Indian Stroke Association (ISA)" },
    { "@type": "Organization", name: "Neurosonology Society of India" },
    {
      "@type": "Organization",
      name: "Indian Federation of Neuro Rehabilitation (IFNR)",
    },
    { "@type": "Organization", name: "World Stroke Organization (WSO)" },
    { "@type": "Organization", name: "Indian Epilepsy Society" },
  ],
  worksFor: {
    "@type": "Hospital",
    name: "Paras Health",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Kanpur",
      addressRegion: "Uttar Pradesh",
      addressCountry: "IN",
    },
  },
  affiliation: [
    {
      "@type": "MedicalClinic",
      name: "Equinox Neuro Clinic",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Vijyant Khand, Gomti Nagar",
        addressLocality: "Lucknow",
        addressRegion: "Uttar Pradesh",
        addressCountry: "IN",
      },
    },
    {
      "@type": "MedicalClinic",
      name: "Medicentrum",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Near SGPGI, Raebareli Road",
        addressLocality: "Lucknow",
        addressRegion: "Uttar Pradesh",
        addressCountry: "IN",
      },
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.8",
    reviewCount: "32",
    bestRating: "5",
  },
  availableService: [
    { "@type": "MedicalProcedure", name: "Stroke Thrombolysis" },
    { "@type": "MedicalProcedure", name: "Epilepsy Treatment" },
    { "@type": "MedicalProcedure", name: "Headache & Migraine Management" },
    { "@type": "MedicalProcedure", name: "Parkinson's & Movement Disorders" },
    { "@type": "MedicalProcedure", name: "EEG Monitoring" },
    { "@type": "MedicalProcedure", name: "EMG & Nerve Conduction Studies" },
  ],
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html
      lang={locale}
      data-scroll-behavior="smooth"
      className={`${fraunces.variable} ${dmSans.variable} ${notoDevanagari.variable}`}
      style={{
        fontFamily:
          locale === "hi"
            ? "var(--font-noto-hi, 'Noto Sans Devanagari', system-ui, sans-serif)"
            : "var(--font-dm-sans, 'DM Sans', sans-serif)",
      }}
    >
      {/* suppressHydrationWarning: browser extensions inject attributes onto <body> */}
      <body
        className="bg-[var(--color-bg)] text-[var(--color-ink)] antialiased overflow-x-hidden"
        suppressHydrationWarning
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <NextIntlClientProvider locale={locale} messages={messages}>
          {children}
          <RevealController />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
