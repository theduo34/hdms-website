import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { ImageResponse } from 'next/og'
import sharp from 'sharp'

/**
 * Link-preview image (1200×630) for WhatsApp, Facebook, X, LinkedIn etc.: a school photo, the crest,
 * the school name and the page title. /og?title=Programmes  — title is optional (defaults to the motto).
 * Sent as a compressed JPEG: WhatsApp drops the picture when the file is large (a PNG here is over 1 MB).
 */
export const runtime = 'nodejs'

const PHOTO = 'https://res.cloudinary.com/dmd0h8mzp/image/upload/c_fill,w_1200,h_630,q_auto,f_jpg/v1/school_building_ftvs0v'
const NAVY = '#0d1b3e'
const GOLD = '#f2c811'

let crest: string | null = null
async function crestDataUrl() {
    if (!crest) {
        const file = await readFile(path.join(process.cwd(), 'public/assets/images/logo/school-crest.png'))
        crest = `data:image/png;base64,${file.toString('base64')}`
    }
    return crest
}

export async function GET(req: Request) {
    const raw = new URL(req.url).searchParams.get('title') ?? ''
    const title = raw.trim().slice(0, 90)
    const logo = await crestDataUrl()

    const png = new ImageResponse(
        (
            <div style={{ width: '100%', height: '100%', display: 'flex', position: 'relative', background: NAVY }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={PHOTO} alt="" width={1200} height={630} style={{ position: 'absolute', top: 0, left: 0, width: 1200, height: 630, objectFit: 'cover' }} />
                <div style={{ position: 'absolute', top: 0, left: 0, width: 1200, height: 630, display: 'flex', background: 'linear-gradient(90deg, rgba(13,27,62,0.96) 0%, rgba(13,27,62,0.88) 48%, rgba(13,27,62,0.35) 100%)' }} />

                <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '64px 72px', width: '100%' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={logo} alt="" width={92} height={92} style={{ width: 92, height: 92, borderRadius: 46, background: '#ffffff' }} />
                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                            <div style={{ color: '#ffffff', fontSize: 34, fontWeight: 800, letterSpacing: -0.5 }}>HDM Heaven&apos;s Dew Montessori</div>
                            <div style={{ color: 'rgba(255,255,255,0.75)', fontSize: 22, marginTop: 4 }}>Koforidua, Eastern Region, Ghana</div>
                        </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', maxWidth: title ? 820 : 1056 }}>
                        <div style={{ width: 72, height: 6, background: GOLD, borderRadius: 3, marginBottom: 26, display: 'flex' }} />
                        <div style={{ color: '#ffffff', fontSize: title.length > 48 ? 56 : 68, fontWeight: 800, lineHeight: 1.08, letterSpacing: -1 }}>
                            {title || 'Faith · Diligence · Excellence'}
                        </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                        <div style={{ color: GOLD, fontSize: 26, fontWeight: 700 }}>hdm.edu.gh</div>
                        {title && <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: 22 }}>· Faith · Diligence · Excellence</div>}
                    </div>
                </div>
            </div>
        ),
        {
            width: 1200,
            height: 630,
        },
    )
    const jpeg = await sharp(Buffer.from(await png.arrayBuffer())).jpeg({ quality: 80, mozjpeg: true }).toBuffer()

    return new Response(new Uint8Array(jpeg), {
        headers: {
            'Content-Type': 'image/jpeg',
            'Cache-Control': 'public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400',
        },
    })
}
