import type { Metadata } from 'next'
import { SCHOOL_NAME, SITE_URL } from '@/lib/site'

/** Link-preview image for a page: school photo, crest, name and the page title (see src/app/og/route.tsx). */
export const shareImage = (title?: string) => ({
    url: title ? `/og?title=${encodeURIComponent(title)}` : '/og',
    width: 1200,
    height: 630,
    type: 'image/jpeg',
    alt: title ? `${title} | ${SCHOOL_NAME}, Koforidua, Ghana` : `${SCHOOL_NAME}, Koforidua, Ghana`,
})

const text = (v: unknown) => (typeof v === 'string' ? v : undefined)

/**
 * Completes a page's metadata so every page shares the same basics:
 * canonical address = the page itself, site name, locale, a share image with the page title,
 * and a large Twitter/X card. Values the page sets itself are kept.
 */
export function pageMetadata(path: string, meta: Metadata): Metadata {
    const title = text(meta.title)
    const og = meta.openGraph ?? {}
    const ogTitle = text(og.title) ?? title
    const ogDescription = text(og.description) ?? text(meta.description)
    const tw = meta.twitter ?? {}
    // The home page shows the motto on its share image; other pages show their own title
    const images = og.images ?? [shareImage(path === "/" ? undefined : ogTitle)]

    return {
        ...meta,
        alternates: { canonical: path, ...meta.alternates },
        openGraph: {
            type: 'website',
            siteName: SCHOOL_NAME,
            locale: 'en_GH',
            ...og,
            title: ogTitle,
            description: ogDescription,
            url: text(og.url) ?? `${SITE_URL}${path === '/' ? '' : path}`,
            images,
        },
        twitter: {
            card: 'summary_large_image',
            ...tw,
            title: text(tw.title) ?? ogTitle,
            description: text(tw.description) ?? ogDescription,
            images: tw.images ?? images,
        },
    }
}
