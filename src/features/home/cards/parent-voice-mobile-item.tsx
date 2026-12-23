"use client"

import { motion } from "motion/react"
import { cn } from "@/lib/utils"
import { ParentVoiceCard, type TestimonialItem } from "@/features/home/cards/parent-voice-card"

/** Mobile: cards alternate left and right and slide in from their side, as on the live site. */
export function ParentVoiceMobileItem({ voice, index }: { voice: TestimonialItem; index: number }) {
  const isEven = index % 2 === 0

  return (
    <motion.li
      initial={{ opacity: 0, x: isEven ? -60 : 60 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: index * 0.05 }}
      className={cn("w-[75%]", isEven ? "mr-auto" : "ml-auto", index !== 0 && "-mt-4")}
    >
      <ParentVoiceCard voice={voice} index={index} />
    </motion.li>
  )
}
