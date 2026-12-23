import { contact, socials } from '@/features/footer/footer-data'
import { isRealPhoto } from '@/lib/media'
import { absoluteUrl, SCHOOL_FULL_NAME, SCHOOL_NAME, SITE_URL } from '@/lib/site'

const ORG_ID = `${SITE_URL}/#school`
const SITE_ID = `${SITE_URL}/#website`
const LOGO = absoluteUrl('/assets/images/logo/school-crest.png')

/** Social profiles that are real (the LinkedIn entry is a placeholder until the school's page exists). */
export const socialProfiles = socials.map((s) => s.href).filter((href) => href !== 'https://www.linkedin.com/')

/**
 * The school itself. Facts come from the footer data (address, phones, email, socials) so search
 * results, AI answers and the page footer always agree.
 */
export const schoolSchema = {
    '@context': 'https://schema.org',
    '@type': ['School', 'EducationalOrganization', 'LocalBusiness'],
    '@id': ORG_ID,
    name: SCHOOL_NAME,
    legalName: SCHOOL_FULL_NAME,
    alternateName: ['HDM', SCHOOL_FULL_NAME, "Heaven's Dew Montessori School Koforidua"],
    description:
        "HDM Heaven's Dew Montessori is a private Christian Montessori school in Koforidua, Eastern Region, Ghana, for children from 18 months (Little Angels) through Year 7 (JHS 1). Founded in 2017 on Faith, Diligence and Excellence.",
    slogan: 'Faith, Diligence and Excellence',
    foundingDate: '2017-09-06',
    url: SITE_URL,
    logo: { '@type': 'ImageObject', url: LOGO, width: 408, height: 409 },
    image: [absoluteUrl('/og'), 'https://res.cloudinary.com/dmd0h8mzp/image/upload/v1/school_building_ftvs0v'],
    email: contact.email,
    telephone: contact.phones[0]?.tel,
    contactPoint: contact.phones.map((p) => ({
        '@type': 'ContactPoint',
        telephone: p.tel,
        email: contact.email,
        contactType: 'admissions',
        areaServed: 'GH',
        availableLanguage: ['English'],
    })),
    address: {
        '@type': 'PostalAddress',
        streetAddress: contact.address[0],
        addressLocality: 'Koforidua',
        addressRegion: 'Eastern Region',
        addressCountry: 'GH',
    },
    geo: { '@type': 'GeoCoordinates', latitude: 6.094, longitude: -0.259 },
    hasMap: 'https://maps.google.com/?q=6.094,-0.259',
    areaServed: [
        { '@type': 'City', name: 'Koforidua' },
        { '@type': 'AdministrativeArea', name: 'Eastern Region, Ghana' },
    ],
    openingHoursSpecification: [
        { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '07:30', closes: '15:30' },
    ],
    educationalLevel: ['Preschool', 'Primary School', 'Junior High School'],
    sameAs: socialProfiles,
}

/** The website. `name` is what Google shows as the site name above each result. */
export const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': SITE_ID,
    name: SCHOOL_NAME,
    alternateName: ['HDM', SCHOOL_FULL_NAME, 'hdm.edu.gh'],
    url: SITE_URL,
    inLanguage: 'en-GH',
    publisher: { '@id': ORG_ID },
}

/** FAQ structured data. Only use on a page that shows exactly these questions and answers. */
export function faqPageSchema(items: { question: string; answer: string }[]) {
    return {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: items.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
    }
}

/** "Home › News & Announcements › Headline" trail shown under a search result. */
export function breadcrumbSchema(items: { name: string; path: string }[]) {
    return {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [{ name: 'Home', path: '/' }, ...items].map((item, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: item.name,
            item: absoluteUrl(item.path),
        })),
    }
}

/** A news article, with the school as publisher. */
export function newsArticleSchema(post: { headline: string; excerpt: string; image: string; publishedAt: string; author: string; path: string }) {
    return {
        '@context': 'https://schema.org',
        '@type': 'NewsArticle',
        headline: post.headline.slice(0, 110),
        description: post.excerpt,
        image: isRealPhoto(post.image) ? [post.image] : [absoluteUrl(`/og?title=${encodeURIComponent(post.headline)}`)],
        datePublished: post.publishedAt,
        dateModified: post.publishedAt,
        author: post.author ? { '@type': 'Person', name: post.author } : { '@id': ORG_ID },
        publisher: { '@id': ORG_ID, '@type': 'Organization', name: SCHOOL_NAME, logo: { '@type': 'ImageObject', url: LOGO } },
        mainEntityOfPage: absoluteUrl(post.path),
        isPartOf: { '@id': SITE_ID },
    }
}
