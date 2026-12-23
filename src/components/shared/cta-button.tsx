import Link from "next/link"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { ReactNode } from "react"

type Variant = 'outline-white' | 'outline' | 'primary' | 'secondary'

type CTAButtonProps = {
    children: ReactNode
    href?: string
    onClick?: () => void
    className?: string
    variant?: Variant
    external?: boolean
    type?: 'button' | 'submit' | 'reset'
    disabled?: boolean
}

const base = "text-sm text-semibold uppercase tracking-widest px-10 h-12 rounded-full transition-[background-color,color,border-color,opacity,transform] inline-flex items-center justify-center gap-2"

const variants: Record<Variant, string> = {
    'outline-white': "border-2 border-white text-white hover:bg-white hover:text-primary",
    // Navy outline for light sections; fills navy on hover
    'outline':       "border border-primary bg-transparent text-foreground hover:bg-primary hover:text-primary-foreground",
    'primary':       "bg-primary text-primary-foreground hover:bg-primary/90",
    'secondary':     "bg-secondary text-secondary-foreground hover:bg-secondary/80",
}

export function CTAButton({
    children,
    href,
    onClick,
    className,
    variant = 'outline-white',
    external,
    type = 'button',
    disabled,
}: CTAButtonProps) {
    const styles = cn(base, variants[variant], disabled && 'opacity-50 pointer-events-none', className)

    if (href) {
        if (external) {
            return (
                <a href={href} target="_blank" rel="noopener noreferrer" className={styles}>
                    {children}
                </a>
            )
        }
        return (
            <Button asChild className={styles}>
                <Link href={href}>{children}</Link>
            </Button>
        )
    }

    return (
        <Button type={type} onClick={onClick} disabled={disabled} className={styles}>
            {children}
        </Button>
    )
}
