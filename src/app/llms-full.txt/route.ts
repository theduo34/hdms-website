import { buildLlmsFullTxt } from '@/lib/llms/build-llms'

/** /llms-full.txt for AI assistants, rebuilt at most once an hour from the site's own data. */
export const revalidate = 3600

export async function GET() {
    return new Response(await buildLlmsFullTxt(), {
        headers: { 'Content-Type': 'text/plain; charset=utf-8', 'X-Robots-Tag': 'noindex' },
    })
}
