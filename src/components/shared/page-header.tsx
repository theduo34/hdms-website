'use client'

import {ReactNode} from 'react'
import {motion} from 'motion/react'
import {
    ClipboardList, Banknote, MapPin, Images, CalendarDays,
    Newspaper, BookOpen, Info, GraduationCap, School,
    Sun, Trophy, Building2, Heart, Users, Globe, Shield, Mail,
} from 'lucide-react'

const EASE = [0.16, 1, 0.3, 1] as const

const ICONS = {
    clipboard: ClipboardList,
    banknote: Banknote,
    mappin: MapPin,
    images: Images,
    calendardays: CalendarDays,
    newspaper: Newspaper,
    bookopen: BookOpen,
    info: Info,
    graduation: GraduationCap,
    school: School,
    sun: Sun,
    trophy: Trophy,
    building2: Building2,
    heart: Heart,
    users: Users,
    globe: Globe,
    shield: Shield,
    mail: Mail,
} as const

type IconName = keyof typeof ICONS

interface PageHeaderProps {
    iconName: IconName
    label: string
    headingLine1: string
    headingLine2: string
    watermark: string
    description?: string
    /** Gold line at the bottom left of the banner. On by default so every page banner matches. */
    accentLine?: boolean
    /** Put both heading lines on one line (line two stays gold) */
    singleLine?: boolean
    children?: ReactNode
}

export function PageHeader({
                               iconName,
                               label,
                               headingLine1,
                               headingLine2,
                               watermark,
                               description,
                               accentLine = true,
                               singleLine = false,
                               children,
                           }: PageHeaderProps) {
    const Icon = ICONS[iconName]

    return (
        <header className="relative overflow-hidden bg-muted">
            <span
                className="absolute right-0 -bottom-4 font-display font-bold italic leading-none text-foreground/[0.04] pointer-events-none select-none whitespace-nowrap"
                style={{fontSize: 'clamp(5rem, 13vw, 10rem)'}}
                aria-hidden
            >
                {watermark}
            </span>

            <div className="site-container relative pb-8 pt-32 md:pb-12 md:pt-36">
                <motion.div
                    className="flex items-center gap-3 mb-4"
                    initial={{opacity: 0, x: -20}}
                    animate={{opacity: 1, x: 0}}
                    transition={{duration: 0.7, ease: EASE}}
                >
                    <span aria-hidden className="block h-px w-6 shrink-0 bg-secondary"/>
                    <Icon className="size-3.5 shrink-0 text-foreground/70" aria-hidden/>
                    <span className="text-[11px] tracking-[0.3em] font-bold uppercase text-foreground/70">
                        {label}
                    </span>
                </motion.div>

                <div className="overflow-hidden">
                    <motion.h1
                        className="max-w-170 font-display font-bold leading-[0.98] tracking-[-0.01em] text-foreground"
                        style={{fontSize: 'clamp(2.5rem, 5.5vw, 5rem)'}}
                        initial={{y: 90, opacity: 0}}
                        animate={{y: 0, opacity: 1}}
                        transition={{duration: 1, delay: 0.1, ease: EASE}}
                    >
                        {singleLine ? (
                            <>
                                <span className="italic">{headingLine1}</span> <span className="text-secondary">{headingLine2}</span>
                            </>
                        ) : (
                            <>
                                <span className="block italic">{headingLine1}</span>
                                <span className="block text-secondary">{headingLine2}</span>
                            </>
                        )}
                    </motion.h1>
                </div>

                {description && (
                    <motion.p
                        className="mt-5 max-w-130 text-[0.95rem] leading-relaxed text-foreground/70"
                        initial={{opacity: 0, y: 16}}
                        animate={{opacity: 1, y: 0}}
                        transition={{duration: 0.7, delay: 0.38, ease: EASE}}
                    >
                        {description}
                    </motion.p>
                )}

                {children && (
                    <motion.div
                        initial={{opacity: 0, y: 10}}
                        animate={{opacity: 1, y: 0}}
                        transition={{duration: 0.6, delay: 0.5, ease: EASE}}
                    >
                        {children}
                    </motion.div>
                )}
            </div>

            {accentLine && (
                <motion.div
                    className="absolute bottom-0 left-0 h-[3px] bg-secondary rounded-r-full"
                    initial={{width: 0}}
                    animate={{width: '6rem'}}
                    transition={{duration: 0.8, delay: 0.55, ease: EASE}}
                    aria-hidden
                />
            )}
        </header>
    )
}
