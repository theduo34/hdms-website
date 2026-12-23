import { FacebookIcon, InstagramIcon, LinkedinIcon, TiktokIcon, YoutubeIcon } from "@/components/shared/social-icons"

/** Official channels. These match `sameAs` in the site's JSON-LD (plus TikTok and LinkedIn). */
export const socials = [
  { icon: FacebookIcon, href: "https://www.facebook.com/heavnsdewmontessori", label: "Facebook" },
  { icon: InstagramIcon, href: "https://www.instagram.com/heavnsdewmontessori", label: "Instagram" },
  { icon: YoutubeIcon, href: "https://www.youtube.com/@HDMHeavensDewMontessori", label: "YouTube" },
  { icon: TiktokIcon, href: "https://www.tiktok.com/@heavensdewmontessori", label: "TikTok" },
  // TODO(owner): placeholder until the school's LinkedIn page address is supplied. Not added to JSON-LD sameAs yet.
  { icon: LinkedinIcon, href: "https://www.linkedin.com/", label: "LinkedIn" },
]

export const contact = {
  address: ["Atekyem, New Juaben South", "Koforidua, E/R", "Ghana"],
  phones: [
    { display: "+233 24 497 4052", tel: "+233244974052" },
    { display: "+233 55 460 3653", tel: "+233554603653" },
  ],
  email: "info@hdm.edu.gh",
}

export const exploreLinks = [
  { label: "About Us", href: "/about-us" },
  { label: "Our Programmes", href: "/programmes" },
  { label: "School Calendar", href: "/calender" },
  { label: "News & Updates", href: "/news-&-announcements" },
]

export const connectLinks = [
  { label: "Admissions", href: "/admissions/apply" },
  { label: "Apply Now", href: "/admissions/apply" },
  { label: "Contact Us", href: "/contact" },
]
