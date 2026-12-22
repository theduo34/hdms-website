import {
  Bike,
  BookOpen,
  Building2,
  CalendarCheck,
  CalendarDays,
  ClipboardPen,
  GraduationCap,
  HandHeart,
  HeartPulse,
  Images,
  Info,
  Mail,
  Newspaper,
  PartyPopper,
  Shield,
  Sun,
  Trophy,
  UserRound,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react"

export type NavChild = {
  title: string
  href: string
  /** One-line description shown in the dropdown and mobile menu. */
  body: string
  icon: LucideIcon
}

export type NavItem = {
  title: string
  /** Shown beside the group in the mobile menu. */
  icon: LucideIcon
  href?: string
  children?: NavChild[]
  /** Link at the foot of a dropdown. */
  footer?: { title: string; href: string }
}

/**
 * Main navigation: five groups, each named for what a parent is looking for.
 * The logo links home, so there is no separate "Home" item.
 */
export const navItems: NavItem[] = [
  {
    title: "About",
    icon: Info,
    children: [
      { title: "Our Story", href: "/about-us", body: "Our vision, story and Montessori way", icon: BookOpen },
      { title: "Our Team", href: "/about-us#team", body: "The people who lead HDM", icon: UserRound },
      { title: "Gallery", href: "/gallery", body: "Photos and videos from school life", icon: Images },
      { title: "Contact Us", href: "/contact", body: "Visit, call or send us a message", icon: Mail },
    ],
  },
  {
    title: "Admissions",
    icon: ClipboardPen,
    children: [
      { title: "Apply", href: "/admissions/apply", body: "Start your child's application", icon: ClipboardPen },
      { title: "Tuition & Fees", href: "/admissions/tuition", body: "Fees, terms and payment plans", icon: Wallet },
      { title: "Visit Campus", href: "/admissions/visit-campus", body: "Book a tour and meet our team", icon: CalendarCheck },
    ],
    footer: { title: "Admissions questions", href: "/admissions/apply#faqs" },
  },
  {
    title: "Academics",
    icon: GraduationCap,
    children: [
      { title: "Programmes", href: "/programmes", body: "Little Angels to Junior High School", icon: GraduationCap },
      { title: "The School Day", href: "/academics/school-day", body: "The rhythm of a day at HDM", icon: Sun },
      { title: "School Calendar", href: "/calender", body: "Term dates, exams and holidays", icon: CalendarDays },
    ],
  },
  {
    title: "Campus Life",
    icon: Trophy,
    children: [
      { title: "Sports & Clubs", href: "/campus-life/sports-and-clubs", body: "Teams, clubs and activities", icon: Bike },
      { title: "Facilities", href: "/campus-life/facilities", body: "Classrooms, labs and grounds", icon: Building2 },
      { title: "Wellbeing", href: "/campus-life/wellbeing", body: "Care, health and pastoral support", icon: HeartPulse },
      { title: "House System", href: "/campus-life/house-system", body: "Our houses and friendly rivalry", icon: Shield },
    ],
  },
  {
    title: "Community",
    icon: Users,
    children: [
      { title: "Parents & Families", href: "/community/parents", body: "Partnering with HDM families", icon: Users },
      { title: "Service & Outreach", href: "/community/service", body: "Serving Koforidua and beyond", icon: HandHeart },
      { title: "News & Announcements", href: "/news-&-announcements", body: "The latest from the school", icon: Newspaper },
      { title: "Events", href: "/calender?filter=event", body: "Celebrations, performances and more", icon: PartyPopper },
    ],
  },
]

/** True when `href` is the current page (or a page below it). Section (#) and filtered (?) links never count. */
export function isActivePath(pathname: string, href: string) {
  return !/[#?]/.test(href) && (pathname === href || pathname.startsWith(`${href}/`))
}

/** True when the current page belongs to this menu group. */
export function isGroupActive(pathname: string, item: NavItem) {
  if (item.children) return item.children.some((c) => isActivePath(pathname, c.href))
  return item.href ? isActivePath(pathname, item.href) : false
}
