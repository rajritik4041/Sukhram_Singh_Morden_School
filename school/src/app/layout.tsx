import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://sukhramsinghmodernschool.edu.in"),
  title: {
    default: "Sukhram Singh Modern Public School | Madhupur, Sonbhadra",
    template: "%s | Sukhram Singh Modern Public School",
  },
  description:
    "Official institutional website of Sukhram Singh Modern Public School, Madhupur, Bat Bantara, Robertsganj, Sonbhadra, Uttar Pradesh (UDISE: 09700319517). Nurturing academic excellence, character, and discipline in Classes 1 to 8 since 2014.",
  keywords: [
    "Sukhram Singh Modern Public School",
    "Sukhram Singh School Madhupur",
    "Schools in Robertsganj",
    "Schools in Sonbhadra",
    "UDISE 09700319517",
    "Best school in Madhupur Sonbhadra",
    "Elementary school Sonbhadra Uttar Pradesh",
    "School admission Robertsganj 2025",
  ],
  authors: [{ name: "Sukhram Singh Modern Public School" }],
  creator: "Sukhram Singh Modern Public School",
  publisher: "Sukhram Singh Modern Public School",
  formatDetection: {
    email: false,
    address: true,
    telephone: false,
  },
  openGraph: {
    title: "Sukhram Singh Modern Public School | Excellence in Education",
    description:
      "Nurturing knowledge, character, and confidence for a brighter tomorrow in Madhupur, Robertsganj, Sonbhadra (UDISE: 09700319517).",
    type: "website",
    locale: "en_IN",
    siteName: "Sukhram Singh Modern Public School",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: "Sukhram Singh Modern Public School",
  alternateName: "सुखराम सिंह मॉडर्न पब्लिक स्कूल",
  identifier: "09700319517",
  foundingDate: "2014",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Madhupur, Bat Bantara",
    addressLocality: "Robertsganj",
    addressRegion: "Uttar Pradesh",
    postalCode: "231216",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 24.698,
    longitude: 83.003,
  },
  hasCredential: "UDISE: 09700319517",
  educationalLevel: "Primary and Upper Primary Education (Classes 1 to 8)",
  isicV4: "8510",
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
