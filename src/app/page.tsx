import { pageMetadata } from "@/lib/metadata"
import type { Metadata } from "next";
import { HomePage } from "@/components/pages/home/home-page";
import { getHomeData } from "@/features/home/home-queries";
import { homeFaqs } from "@/features/home/home-faq";
import { JsonLd } from "@/components/shared/json-ld";
import { faqPageSchema } from "@/lib/structured-data";

// Rebuild the cached home page at most every 5 minutes, so new news, events
// and testimonials appear quickly while every visitor still gets static HTML.
export const revalidate = 300;

export const metadata: Metadata = pageMetadata("/", {
  title: {
    absolute: "HDM Heaven's Dew Montessori | Montessori School in Koforidua, Ghana · Crèche to JHS",
  },
  description:
    "Where every child's potential is discovered, not assigned. HDM Heaven's Dew Montessori in Koforidua, Ghana, blends timeless Montessori wisdom with modern excellence - raising confident, curious, and capable leaders grounded in Faith, Diligence, and Excellence.",
  alternates: { canonical: "https://www.hdm.edu.gh" },
  openGraph: {
    title: "HDM Heaven's Dew Montessori | Montessori School in Koforidua, Ghana",
    description:
      "At HDM Heaven's Dew Montessori, we don't just educate children - we shape futures. From Little Angels to Year 7, every child is nurtured in an environment built on Faith, Diligence, and Excellence. Koforidua's most trusted Montessori experience awaits your child.",
    url: "https://www.hdm.edu.gh",
  },
  twitter: {
    title: "HDM Heaven's Dew Montessori | Montessori School in Koforidua, Ghana",
    description:
      "Your child deserves more than a classroom - they deserve a calling. Enrol at HDM Heaven's Dew Montessori, Koforidua, and watch them thrive in Faith, Diligence, and Excellence.",
  },
});

export default async function Home() {
  const data = await getHomeData();
  return (
    <>
      {/* The same questions and answers shown in the home FAQ section */}
      <JsonLd data={faqPageSchema(homeFaqs)} />
      <HomePage data={data} />
    </>
  );
}
