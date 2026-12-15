import type { Metadata, Viewport } from "next";
import { Atkinson_Hyperlegible, Lexend } from "next/font/google";
import { INIT_SCRIPT } from "@/lib/a11y-prefs";
import {
  CONTACT_EMAIL,
  DONATION_URL,
  ORG_CITY,
  ORG_POSTAL_CODE,
  ORG_RNA,
  ORG_SIREN,
  ORG_SIRET,
  ORG_STREET,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_SLOGAN,
  SITE_TOPICS,
  SITE_URL,
} from "@/lib/site";
import FocusAssist from "@/components/FocusAssist";
import ConsentBanner from "@/components/ConsentBanner";
import "./globals.css";

const atkinson = Atkinson_Hyperlegible({
  variable: "--font-atkinson",
  weight: ["400", "700"],
  subsets: ["latin"],
  display: "swap",
});

// Chargée uniquement si la personne active l'option « Lecture facilitée ».
const lexend = Lexend({
  variable: "--font-lexend",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | Association d’accessibilité numérique`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: SITE_NAME,
    title: `${SITE_NAME} | Pour un monde numérique sans barrières`,
    description: SITE_DESCRIPTION,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} | Pour un monde numérique sans barrières`,
    description: SITE_DESCRIPTION,
  },
  robots: { index: true, follow: true },
  // Codes de validation Search Console / Bing (facultatifs, à fournir au moment de la construction).
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
      : undefined,
  },
};

export const viewport: Viewport = {
  themeColor: "#0a1a33",
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "NGO",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      legalName: "INSTITUT LEMOINE ACCESSIBILITE",
      url: SITE_URL,
      email: CONTACT_EMAIL,
      description: SITE_DESCRIPTION,
      slogan: SITE_SLOGAN,
      knowsAbout: SITE_TOPICS,
      areaServed: "FR",
      foundingLocation: "Paris, France",
      identifier: [
        { "@type": "PropertyValue", propertyID: "RNA", value: ORG_RNA },
        { "@type": "PropertyValue", propertyID: "SIREN", value: ORG_SIREN.replace(/\s/g, "") },
        { "@type": "PropertyValue", propertyID: "SIRET", value: ORG_SIRET.replace(/\s/g, "") },
      ],
      address: {
        "@type": "PostalAddress",
        streetAddress: ORG_STREET,
        postalCode: ORG_POSTAL_CODE,
        addressLocality: ORG_CITY,
        addressCountry: "FR",
      },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: CONTACT_EMAIL,
        availableLanguage: "fr",
      },
      potentialAction: {
        "@type": "DonateAction",
        name: "Faire un don sur HelloAsso",
        target: {
          "@type": "EntryPoint",
          urlTemplate: DONATION_URL,
          actionPlatform: [
            "http://schema.org/DesktopWebPlatform",
            "http://schema.org/MobileWebPlatform",
          ],
        },
        recipient: { "@id": `${SITE_URL}/#organization` },
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      description: SITE_DESCRIPTION,
      inLanguage: "fr-FR",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${atkinson.variable} ${lexend.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: INIT_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body>
        <a className="skip-link" href="#contenu-principal">
          Aller au contenu principal
        </a>
        {children}
        <FocusAssist />
        <ConsentBanner />
      </body>
    </html>
  );
}
