import type { Metadata } from "next";
import { Hanken_Grotesk, JetBrains_Mono, Manrope } from "next/font/google";
import "./globals.css";
import { HashScroll } from "@/components/hash-scroll";
import { MotionProvider } from "@/components/motion-provider";
import { JsonLd } from "@/components/json-ld";
import { education, profile } from "@/data/portfolio";
import { siteUrl } from "@/lib/metadata";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const hankenGrotesk = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken-grotesk",
  display: "swap",
});

const description =
  "Madhur Jain is a product manager at PRISM, the parent company of OYO, working on pricing, conversion, and AI products for OYO US and Motel 6.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profile.name} | Product Manager for Growth, Pricing and AI`,
    template: `%s | ${profile.name}`,
  },
  description,
  applicationName: `${profile.name} Portfolio`,
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
  keywords: [
    "Madhur Jain",
    "Product Manager",
    "Senior Product Manager",
    "AI Product Manager",
    "Growth Product Manager",
    "Pricing Product Manager",
    "Product portfolio",
  ],
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  category: "Product management portfolio",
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
  openGraph: {
    type: "website",
    url: siteUrl,
    title: `${profile.name} | Product Manager for Growth, Pricing and AI`,
    description,
    siteName: `${profile.name} Portfolio`,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Madhur Jain, product manager for growth, pricing, and AI",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} | Product Manager for Growth, Pricing and AI`,
    description,
    images: ["/opengraph-image"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${manrope.variable} ${hankenGrotesk.variable} ${jetBrainsMono.variable}`}>
      <body>
        <MotionProvider />
        <HashScroll />
        {children}
        <JsonLd
          data={{
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "WebSite",
                  "@id": `${siteUrl}/#website`,
                  url: siteUrl,
                  name: `${profile.name} Portfolio`,
                  description,
                  inLanguage: "en-IN",
                  author: { "@id": `${siteUrl}/#person` },
                },
                {
                  "@type": "Person",
                  "@id": `${siteUrl}/#person`,
                  name: profile.name,
                  url: siteUrl,
                  jobTitle: "Product Manager III",
                  description: profile.bio,
                  image: `${siteUrl}${profile.portrait}`,
                  homeLocation: {
                    "@type": "Place",
                    name: profile.location,
                  },
                  worksFor: {
                    "@type": "Organization",
                    name: "PRISM",
                    description: "Parent company of OYO",
                  },
                  alumniOf: [
                    { "@type": "CollegeOrUniversity", name: education.institution },
                    { "@type": "Organization", name: "SplashLearn" },
                    { "@type": "Organization", name: "Honasa Consumer Limited", alternateName: "Mamaearth" },
                  ],
                  sameAs: [profile.linkedinUrl, profile.githubUrl],
                  knowsAbout: [
                    "AI product management",
                    "Consumer products",
                    "LLM evaluation",
                    "Text-to-SQL",
                    "Agentic workflows",
                    "Data products",
                    "Consumer growth",
                    "Pricing",
                    "Monetization",
                    "Ecommerce",
                    "Product strategy",
                  ],
                },
              ],
          }}
        />
      </body>
    </html>
  );
}
