import type { Metadata } from "next";
import { Geist, Geist_Mono, Crimson_Pro, Inter } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/provider/motion-provider";
import { jsonLd } from "@/lib/jsonLd";
import { faqSchema } from "@/lib/faqSchema";
import { Toaster } from "@/components/ui/sonner";
import { SiteLayout } from "@/components/layout/site-layout";
import { Footer } from "@/components/layout/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

// Titles and the site header (bold, tight, plain)
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const crimsonPro = Crimson_Pro({
  variable: "--font-crimson-pro",
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.hdm.edu.gh"),
  title: {
    default: "Heaven's Dew Montessori School | Faith, Diligence & Excellence",
    template: "%s | HDM Heaven's Dew Montessori",
  },
  description:
    "Heaven's Dew Montessori School (HDM) — Koforidua's best Montessori school offering Preschool, Primary, and Junior High School (JHS) education. Built on Faith, Diligence, and Excellence. Enrol your child today at hdm.edu.gh.",
  keywords: [
    // Identity
    "HDM Heaven's Dew Montessori",
    "Heaven's Dew Montessori School",
    "HDM",
    "HDM School Ghana",
    // Best school queries
    "best Montessori school in Koforidua",
    "best Montessori school Ghana",
    "best private school Koforidua",
    "best school in Eastern Region Ghana",
    "best JHS in Koforidua",
    "best Junior High School Ghana",
    "best Junior High School Eastern Region",
    "top primary school Koforidua",
    "top Montessori school Ghana",
    // Location-based
    "Montessori school Koforidua",
    "Montessori school Eastern Region Ghana",
    "preschool Koforidua Ghana",
    "private school Koforidua Ghana",
    "primary school Koforidua",
    "Junior High School Koforidua",
    "JHS Koforidua Ghana",
    // Educational focus
    "Montessori education Ghana",
    "child-centred learning Ghana",
    "holistic education Ghana",
    "faith-based school Ghana",
    "Christian school Koforidua Ghana",
    // Programmes
    "Little Angels preschool Ghana",
    "Nursery school Koforidua",
    "Reception class Ghana",
    "Year 7 JHS Ghana",
    "BECE preparation school Ghana",
    "after-school programme Ghana",
    // Values
    "Faith Diligence Excellence",
  ],
  authors: [{ name: "Heaven's Dew Montessori School", url: "https://www.hdm.edu.gh" }],
  creator: "Heaven's Dew Montessori School",
  publisher: "Heaven's Dew Montessori School",
  category: "Education",
  applicationName: "HDM Heaven's Dew Montessori",
  generator: "Next.js",
  referrer: "origin-when-cross-origin",
  openGraph: {
    title: "Heaven's Dew Montessori School | Koforidua's Premier Montessori",
    description:
      "At HDM — Heaven's Dew Montessori School, we don't just educate children, we shape futures. Preschool to Junior High School (JHS) in Koforidua, Ghana. Faith, Diligence, and Excellence. Apply now at hdm.edu.gh.",
    url: "https://www.hdm.edu.gh",
    siteName: "Heaven's Dew Montessori School",
    locale: "en_GH",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Heaven's Dew Montessori School — Koforidua, Ghana | Faith, Diligence & Excellence",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Heaven's Dew Montessori School | Koforidua's Best Montessori",
    description:
      "Your child deserves more than a classroom — they deserve a calling. Enrol at HDM Heaven's Dew Montessori, Koforidua, Ghana. Preschool to JHS. Faith, Diligence & Excellence.",
    images: ["/opengraph-image"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    other: [
      { rel: "manifest", url: "/site.webmanifest" },
    ],
  },
  manifest: "/site.webmanifest",
  appleWebApp: {
    capable: true,
    title: "HDM Heaven's Dew Montessori",
    statusBarStyle: "default",
  },
  alternates: {
    canonical: "https://www.hdm.edu.gh",
    languages: {
      "en-GH": "https://www.hdm.edu.gh",
    },
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GH">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
        {/* AI discoverability */}
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLMs.txt — AI index" />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} ${crimsonPro.variable} ${inter.variable} antialiased`}>
        <MotionProvider>
          <SiteLayout footer={<Footer />}>
            {children}
            <Toaster position={"top-center"} richColors />
          </SiteLayout>
        </MotionProvider>
      </body>
    </html>
  );
}