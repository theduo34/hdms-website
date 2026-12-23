import { faqSchema } from "@/lib/faqSchema"

/**
 * Questions shown on the home page. Taken from the site-wide FAQ structured data,
 * so the visible answers always match what search engines are told.
 */
const HOME_QUESTIONS = [
  "What age does HDM Heaven's Dew Montessori accept?",
  "What programmes does HDM Heaven's Dew Montessori offer?",
  "What are the school hours at HDM Heaven's Dew Montessori?",
  "How do I enrol my child at HDM Heaven's Dew Montessori?",
  "What is the difference between a Montessori school and a regular school?",
  "Does HDM Heaven's Dew Montessori have an after-school programme?",
]

export const homeFaqs = HOME_QUESTIONS.flatMap((q) => {
  const entry = faqSchema.mainEntity.find((e) => e.name === q)
  return entry ? [{ question: entry.name, answer: entry.acceptedAnswer.text }] : []
})
