import type { Metadata } from "next";
import { Noto_Sans_Sinhala } from "next/font/google";
import "./globals.css";

// Configure Noto Sans Sinhala font
const notoSansSinhala = Noto_Sans_Sinhala({
  subsets: ["sinhala"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-sinhala",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Setharana Travels | ඔබේ සිහින සංචාරය අදම ආරම්භ කරන්න",
  description: "ශ්‍රී ලංකාවේ විශ්වාසනීය සංචාරක සේවාව සමඟ ආරක්ෂිත සහ මතකයෙන් නොමැකෙන සංචාරයක්. බෞද්ධ වන්දනා චාරිකා, ශ්‍රී පාද වන්දනා චාරිකා, එක්දින සංචාර, පවුල් සංචාර සහ විශේෂ සංචාරක පැකේජ සඳහා අනුරාධපුරයේ හොඳම සංචාරක සේවාව.",
  keywords: "වන්දනා චාරිකා, ශ්‍රී පාද වන්දනා, එක්දින සංචාර, පවුල් සංචාර, සංචාරක සේවා, Setharana Travels, ශ්‍රී ලංකා සංචාරක සේවා, අනුරාධපුර සංචාර",
  authors: [{ name: "Setharana Travels", url: "https://setharanatravels.lk" }],
  creator: "Setharana Travels",
  publisher: "Setharana Travels",
  metadataBase: new URL("https://setharanatravels.lk"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Setharana Travels | ඔබේ සිහින සංචාරය අදම ආරම්භ කරන්න",
    description: "ශ්‍රී ලංකාවේ විශ්වාසනීය සංචාරක සේවාව සමඟ ආරක්ෂිත සහ මතකයෙන් නොමැකෙන සංචාරයක්. අනුරාධපුරයේ සිට ක්‍රියාත්මක වන ප්‍රමුඛතම සංචාරක ආයතනය.",
    url: "https://setharanatravels.lk",
    siteName: "Setharana Travels",
    locale: "si_LK",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Setharana Travels | ඔබේ සිහින සංචාරය අදම ආරම්භ කරන්න",
    description: "ශ්‍රී ලංකාවේ විශ්වාසනීය සංචාරක සේවාව සමඟ ආරක්ෂිත සහ මතකයෙන් නොමැකෙන සංචාරයක්.",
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
    "@type": "TravelAgency",
    "name": "Setharana Travels",
    "logo": "/logo.png",
    "image": "/logo.png",
    "@id": "https://setharanatravels.lk/#agency",
    "url": "https://setharanatravels.lk",
    "telephone": "+94774222970",
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Anuradhapura",
      "addressLocality": "Anuradhapura",
      "postalCode": "50000",
      "addressCountry": "LK"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 8.3444,
      "longitude": 80.3168
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"
      ],
      "opens": "00:00",
      "closes": "23:59"
    },
    "sameAs": [
      "https://facebook.com/profile.php?id=100086577527000",
      "https://youtube.com/@srysetharanatv4741"
    ]
  };

  return (
    <html
      lang="si"
      className={`${notoSansSinhala.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col font-sinhala bg-white text-gray-900 select-none antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
