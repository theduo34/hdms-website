import type { Metadata } from "next";
import { Geist, Geist_Mono, Crimson_Pro, Inter } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/provider/motion-provider";
import { schoolSchema, websiteSchema } from "@/lib/structured-data";
import { JsonLd } from "@/components/shared/json-ld";
import { shareImage } from "@/lib/metadata";
import { SCHOOL_NAME, SITE_URL } from "@/lib/site";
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
  metadataBase: new URL(SITE_URL),
  title: {
    default: "HDM Heaven's Dew Montessori | Montessori School in Koforidua, Ghana",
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
  authors: [{ name: SCHOOL_NAME, url: SITE_URL }],
  creator: "Heaven's Dew Montessori School",
  publisher: "Heaven's Dew Montessori School",
  category: "Education",
  applicationName: "HDM Heaven's Dew Montessori",
  generator: "Next.js",
  referrer: "origin-when-cross-origin",
  // Pages fill in their own title, description, address and share image (src/lib/metadata.ts)
  openGraph: {
    siteName: SCHOOL_NAME,
    locale: "en_GH",
    type: "website",
    url: SITE_URL,
    images: [shareImage()],
  },
  twitter: {
    card: "summary_large_image",
    images: [shareImage().url],
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-16x16.png?v=2", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png?v=2", sizes: "32x32", type: "image/png" },
      { url: "/favicon-48x48.png?v=2", sizes: "48x48", type: "image/png" },
      { url: "/favicon-96x96.png?v=2", sizes: "96x96", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png?v=2", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/site.webmanifest",
  appleWebApp: {
    capable: true,
    title: "HDM Heaven's Dew Montessori",
    statusBarStyle: "default",
  },
  // Codes from Google Search Console and Bing Webmaster Tools (set in Vercel env vars)
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
      : undefined,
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
        <JsonLd data={[schoolSchema, websiteSchema]} />
        {/* AI discoverability */}
        <link rel="alternate" type="text/markdown" href="/llms.txt" title="Summary for AI assistants (llms.txt)" />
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