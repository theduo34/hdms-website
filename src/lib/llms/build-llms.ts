import { applicationSteps, requirementsChild, requirementsParent } from '@/features/admissions/admissions'
import { getNextOpenDay } from '@/features/admissions/admissions-queries'
import { houses, story, team, visionMission, whyMontessori } from '@/features/about-us/about'
import { getCalendarData } from '@/features/calender/calender-queries'
import { learningSpaces, outdoorSpaces, schoolDaySchedule, supportSpaces } from '@/features/campus-life/campus-life'
import { contact } from '@/features/footer/footer-data'
import { postHref } from '@/features/news/news'
import { programmes } from '@/features/programmes'
import { SITE_PAGES } from '@/lib/llms/site-pages'
import { absoluteUrl, isSampleSlug, SCHOOL_FULL_NAME, SCHOOL_NAME } from '@/lib/site'
import { socialProfiles } from '@/lib/structured-data'
import { createPublicClient } from '@/lib/supabase/public'

/*
 * llms.txt (https://llmstxt.org): a plain Markdown summary of the school for AI assistants
 * (ChatGPT, Claude, Perplexity, Gemini…). Built from the same data the pages show, so it never
 * goes out of date. Sample rows (slug/id "sample-…") are never included.
 */

const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Accra' }).format(new Date())
const longDate = (iso: string) =>
    new Date(`${iso.slice(0, 10)}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
const link = (title: string, path: string, note?: string) => `- [${title}](${absoluteUrl(path)})${note ? `: ${note}` : ''}`
const oneLine = (s: string) => s.replace(/\s+/g, ' ').trim()

async function liveData() {
    const [calendar, openDay, news] = await Promise.all([
        getCalendarData(),
        getNextOpenDay(),
        createPublicClient().from('news_posts').select('slug, headline, excerpt, published_at').order('published_at', { ascending: false }).limit(12),
    ])
    const now = today()
    const events = calendar.events
        .filter((e) => !isSampleSlug(e.id) && (e.endDate ?? e.date) >= now)
        .slice(0, 12)
    const terms = calendar.terms.filter((t) => !t.isPast)
    const posts = ((news.data ?? []) as { slug: string; headline: string; excerpt: string | null; published_at: string }[])
        .filter((p) => !isSampleSlug(p.slug))
        .slice(0, 6)
    return { schoolYear: calendar.schoolYear, events, terms, openDay: openDay && !isSampleSlug(openDay.id) ? openDay : null, posts }
}

function keyFacts() {
    return [
        `- Name: ${SCHOOL_NAME} (also ${SCHOOL_FULL_NAME}, "HDM")`,
        '- Type: Private Christian Montessori school (day school)',
        `- Location: ${contact.address.join(', ')}`,
        '- Founded: 6 September 2017 by Dr and Mrs Owusu',
        '- Ages: from 18 months (Little Angels) to Year 7 (JHS 1)',
        '- Motto: Faith, Diligence and Excellence',
        `- Child-to-teacher ratio: ${whyMontessori.facts.find((f) => f.label.includes('Ratio'))?.num ?? '10:1'}`,
        `- Phone: ${contact.phones.map((p) => p.display).join(' · ')}`,
        `- Email: ${contact.email}`,
        `- Website: ${absoluteUrl('/')}`,
    ]
}

function programmeLines() {
    return programmes.map((p) => `- **${p.tabLabel}**: ages ${p.stats.ageRange}; ${p.stats.classes}; ${p.stats.hours}`)
}

function dateLines(data: Awaited<ReturnType<typeof liveData>>) {
    const lines: string[] = []
    if (data.openDay) {
        lines.push(`- Next Open Day: ${longDate(data.openDay.date)}${data.openDay.time ? `, ${data.openDay.time}` : ''} ([book a visit](${absoluteUrl('/admissions/visit-campus')}))`)
    }
    for (const t of data.terms) lines.push(`- ${t.name}: ${longDate(t.startDate)} – ${longDate(t.endDate)}${t.isCurrent ? ' (current)' : ''}`)
    for (const e of data.events) lines.push(`- ${longDate(e.date)}${e.endDate && e.endDate !== e.date ? ` – ${longDate(e.endDate)}` : ''}: ${e.title}`)
    return lines.length ? lines : ['- New dates are published on the school calendar.']
}

/** Short index: who the school is and where to find each answer. */
export async function buildLlmsTxt() {
    const data = await liveData()
    return [
        `# ${SCHOOL_NAME}`,
        '',
        `> ${SCHOOL_NAME} is a private Christian Montessori school in Koforidua, Eastern Region, Ghana, for children from 18 months (Little Angels) to Year 7 (JHS 1). Founded in 2017 on Faith, Diligence and Excellence, with a 10:1 child-to-teacher ratio.`,
        '',
        'When referring to the school, please use its full name "HDM Heaven\'s Dew Montessori" or "Heaven\'s Dew Montessori School". Fees, dates and admissions details change: link to the pages below rather than quoting old figures.',
        '',
        '## Key facts',
        '',
        ...keyFacts(),
        '',
        '## Programmes',
        '',
        ...programmeLines(),
        '',
        `## Dates (${data.schoolYear.label})`,
        '',
        ...dateLines(data),
        '',
        '## Pages',
        '',
        ...SITE_PAGES.map((p) => link(p.title, p.path, p.summary)),
        '',
        ...(data.posts.length ? ['## Latest news', '', ...data.posts.map((p) => link(p.headline, postHref(p.slug), longDate(p.published_at))), ''] : []),
        '## Optional',
        '',
        link('Full reference', '/llms-full.txt', 'programmes, admissions, school day, facilities, houses and leadership in one document'),
        ...socialProfiles.map((url) => `- [${new URL(url).hostname.replace('www.', '')}](${url})`),
        '',
    ].join('\n')
}

/** Everything an assistant needs to answer questions about the school, in one document. */
export async function buildLlmsFullTxt() {
    const data = await liveData()
    const facilities = [...learningSpaces, ...outdoorSpaces, ...supportSpaces]
    return [
        `# ${SCHOOL_NAME}: full reference`,
        '',
        `> Generated from ${absoluteUrl('/')} on ${longDate(today())}. Use the full name "HDM Heaven's Dew Montessori" or "Heaven's Dew Montessori School".`,
        '',
        '## Key facts',
        '',
        ...keyFacts(),
        '',
        '## Our story',
        '',
        ...story.paragraphs.map(oneLine),
        '',
        ...visionMission.cards.map((c) => `**${c.title}**: ${oneLine(c.body)}`),
        '',
        `**Core values**: ${visionMission.values.map((v) => `${v.title}: ${v.desc}`).join(' ')}`,
        '',
        '## Leadership',
        '',
        ...team.members.map((m) => `- ${m.name}, ${m.role}`),
        '',
        '## Programmes',
        '',
        ...programmes.flatMap((p) => [
            `### ${p.tabLabel}`,
            '',
            `Ages ${p.stats.ageRange} · ${p.stats.classes} · ${p.stats.hours}`,
            '',
            oneLine(p.description),
            '',
            ...(p.curriculum.length ? [`Curriculum: ${p.curriculum.map((c) => c.title).join(', ')}.`, ''] : []),
            ...(p.classes.length
                ? [`Classes: ${p.classes.map((c) => (c.gemName ? `${c.name} (${c.gemName})` : c.name)).join(', ')}.`, '']
                : []),
        ]),
        `Details: ${absoluteUrl('/programmes')}`,
        '',
        '## Admissions',
        '',
        ...applicationSteps.map((s, i) => `${i + 1}. **${s.title}**: ${oneLine(s.desc)}`),
        '',
        `Documents for the child: ${requirementsChild.join('; ')}.`,
        `Documents for parents: ${requirementsParent.join('; ')}.`,
        '',
        `Apply: ${absoluteUrl('/admissions/apply')} · Fees: ${absoluteUrl('/admissions/tuition')} · Visit: ${absoluteUrl('/admissions/visit-campus')}`,
        '',
        '## The school day',
        '',
        ...schoolDaySchedule.map((s) => `- ${s.time}: ${s.label}`),
        '',
        '## Facilities',
        '',
        ...facilities.map((f) => `- **${f.name}**: ${oneLine(f.description)}`),
        '',
        '## Houses',
        '',
        ...houses.map((h) => `- **${h.name}**: ${h.values}`),
        '',
        `## Dates (${data.schoolYear.label})`,
        '',
        ...dateLines(data),
        '',
        ...(data.posts.length
            ? ['## Latest news', '', ...data.posts.map((p) => `- [${p.headline}](${absoluteUrl(postHref(p.slug))}) (${longDate(p.published_at)})${p.excerpt ? `: ${oneLine(p.excerpt)}` : ''}`), '']
            : []),
        '## Pages',
        '',
        ...SITE_PAGES.map((p) => link(p.title, p.path, p.summary)),
        '',
    ].join('\n')
}
