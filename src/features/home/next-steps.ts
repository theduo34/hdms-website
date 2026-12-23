import { GraduationCap, Mail, MapPin, type LucideIcon } from "lucide-react"

export interface NextStep {
  title: string
  description: string
  cta: string
  href: string
  icon: LucideIcon
  image: string
}

export const nextSteps: NextStep[] = [
  {
    title: "APPLY FOR\nADMISSION",
    description: "Begin your child’s journey with us. Submit an application and take the first step toward a world-class Montessori education.",
    cta: "APPLY NOW",
    href: "/admissions/apply",
    icon: GraduationCap,
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&q=80",
  },
  {
    title: "VISIT OUR\nCAMPUS",
    description: "See the prepared environment, meet our team and experience the atmosphere that makes HDM feel like home.",
    cta: "BOOK A VISIT",
    href: "/admissions/visit-campus",
    icon: MapPin,
    image: "https://res.cloudinary.com/dmd0h8mzp/image/upload/c_limit,w_900,q_auto,f_auto/v1/school_building_ftvs0v",
  },
  {
    title: "SEND US AN\nENQUIRY",
    description: "Have questions about our programmes, fees, or school life? Our admissions team is ready to help.",
    cta: "CONTACT US",
    href: "/contact",
    icon: Mail,
    image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&q=80",
  },
]
