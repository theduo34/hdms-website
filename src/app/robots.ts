import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site'

/** Private areas: the admin dashboard, sign-in and API routes. Everything else may be crawled. */
const PRIVATE = ['/admin', '/login', '/api/']

/** Search engines and AI assistants that are welcome to read the public site, so the school appears in their answers. */
const WELCOME_BOTS = [
    'Googlebot', 'Bingbot', 'Applebot', 'DuckDuckBot', 'YandexBot',
    // AI search and assistants
    'OAI-SearchBot', 'ChatGPT-User', 'GPTBot',
    'ClaudeBot', 'Claude-User', 'Claude-SearchBot',
    'PerplexityBot', 'Perplexity-User',
    'Google-Extended', 'Applebot-Extended',
    'meta-externalagent', 'Amazonbot', 'CCBot', 'cohere-ai', 'MistralAI-User',
    // Link previews when a page is shared
    'facebookexternalhit', 'Twitterbot', 'LinkedInBot', 'WhatsApp', 'Slackbot', 'TelegramBot', 'Discordbot',
]

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            { userAgent: '*', allow: '/', disallow: PRIVATE },
            { userAgent: WELCOME_BOTS, allow: '/', disallow: PRIVATE },
        ],
        sitemap: `${SITE_URL}/sitemap.xml`,
        host: SITE_URL,
    }
}
