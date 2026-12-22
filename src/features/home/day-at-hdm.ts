import { schoolDaySchedule } from "@/features/campus-life/campus-life"

export interface DayMoment {
  time: string
  label: string
  desc: string
  image?: { src: string; alt: string }
}

const cloudinary = (id: string) => `https://res.cloudinary.com/dmd0h8mzp/image/upload/c_limit,w_900,q_auto,f_auto/v1/${id}`

/** Photos shown beside selected moments of the day, keyed by schedule label. */
const momentImages: Record<string, DayMoment["image"]> = {
  "Gates Open & Arrival": { src: cloudinary("school_building_ftvs0v"), alt: "The HDM Heaven's Dew Montessori campus in the morning" },
  "Morning Work Cycle": { src: cloudinary("home5_iaxp6n"), alt: "Children working with Montessori materials in a classroom" },
  "Break & Morning Snack": { src: cloudinary("home6_nogd8s"), alt: "Pupils playing together during a school activity" },
  "Specialist & Enrichment": { src: cloudinary("home1_dw0ei5"), alt: "A pupil concentrating on a hands-on activity" },
}

/** The school day as shown on the home page. Same source as /academics/school-day, so they never disagree. */
export const dayMoments: DayMoment[] = schoolDaySchedule.map((item) => ({
  ...item,
  image: momentImages[item.label],
}))

export const dayAtHdmIntro = {
  label: "SEE THE DIFFERENCE",
  heading: "A DAY AT HDM",
  body: "Montessori is not just a method on paper. It is the rhythm of a school day where children are known, trusted and supported to grow.",
  stages: "From Little Angels to Year 7",
  cta: { label: "More about the school day", href: "/academics/school-day" },
}
