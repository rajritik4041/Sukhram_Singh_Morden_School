import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://sukhramsinghmodernschool.edu.in"),
  title: {
    default: "Sukhram Singh Modern Public School (Sample Design Concept) | Madhupur, Sonbhadra",
    template: "%s | Sukhram Singh Modern Public School (Sample Design)",
  },
  description:
    "Independent sample design concept created for demonstration purposes only. Not the official website of Sukhram Singh Modern Public School, Madhupur, Robertsganj, Sonbhadra.",
  keywords: [
    "Sukhram Singh Modern Public School Sample",
    "Sukhram Singh School Madhupur Demo",
    "School website design concept",
    "Madhupur Robertsganj Sonbhadra",
    "Elementary education demo website",
  ],
  authors: [{ name: "Independent Design Concept" }],
  creator: "Independent Design Concept",
  publisher: "Independent Design Concept",
  formatDetection: {
    email: false,
    address: true,
    telephone: false,
  },
  openGraph: {
    title: "Sukhram Singh Modern Public School (Sample Design Concept)",
    description:
      "Independent sample design created for demonstration purposes only. Not the official website of Sukhram Singh Modern Public School.",
    type: "website",
    locale: "en_IN",
    siteName: "Sukhram Singh Modern Public School (Sample Concept)",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: "Sukhram Singh Modern Public School (Sample Design)",
  alternateName: "सुखराम सिंह मॉडर्न पब्लिक स्कूल (सैंपल डिज़ाइन)",
  foundingDate: "2014",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Madhupur, Bat Bantara",
    addressLocality: "Robertsganj",
    addressRegion: "Uttar Pradesh",
    postalCode: "231216",
    addressCountry: "IN",
  },
  educationalLevel: "Primary and Upper Primary Education (Classes 1 to 8)",
  description: "Sample institutional website design created for demonstration purposes only.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full antialiased scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,600;0,700;0,800;1,600;1,700&family=Poppins:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#F7F8FA] text-[#172B4D] selection:bg-[#C6A15B]/30 selection:text-[#102A43]">
        {children}
      </body>
    </html>
  );
}
