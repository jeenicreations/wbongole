import type { Metadata, Viewport } from "next";
import { Michroma, Plus_Jakarta_Sans, Syncopate } from "next/font/google";
import "./globals.css";
import { BRAND } from "@/lib/constants";

const michroma = Michroma({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-michroma",
  display: "swap",
});

const syncopate = Syncopate({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-syncopate",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://worldbuilding.in";

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "WORLD BUILDING | Digital Marketing & Software Development Company",
    template: "%s | WORLD BUILDING",
  },
  description:
    "WORLD BUILDING is a digital marketing and software development company in Ongole, Andhra Pradesh, India. We deliver Digital Marketing, SEO, Website Development, App Development, and Custom Software Solutions.",
  keywords: [
    "WORLD BUILDING",
    "Digital Marketing Ongole",
    "Software Development Ongole",
    "Website Development Andhra Pradesh",
    "App Development India",
    "SEO Services Ongole",
    "Custom CRM Solutions",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: BRAND.name,
    title: "WORLD BUILDING — BUILDING THE DIGITAL FUTURE.",
    description: BRAND.subheadline,
    images: [
      {
        url: "/images/worldbuilding-logo-original.png",
        width: 1024,
        height: 682,
        alt: "WORLD BUILDING Official Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "WORLD BUILDING — BUILDING THE DIGITAL FUTURE.",
    description: BRAND.subheadline,
    images: ["/images/worldbuilding-logo-original.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: BRAND.name,
    description: BRAND.subheadline,
    telephone: BRAND.phoneDisplay,
    url: siteUrl,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${BRAND.address.building}, ${BRAND.address.street}, ${BRAND.address.locality}`,
      addressLocality: BRAND.address.city,
      addressRegion: BRAND.address.state,
      postalCode: BRAND.address.pinCode,
      addressCountry: "IN",
    },
    areaServed: ["Ongole", "Andhra Pradesh", "India"],
    serviceType: [
      "Digital Marketing",
      "SEO",
      "Website Development",
      "App Development",
      "Software Development",
    ],
  };

  return (
    <html
      lang="en"
      className={`${michroma.variable} ${syncopate.variable} ${jakarta.variable}`}
    >
      <body className="bg-black text-white antialiased selection:bg-[#FF2020] selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
