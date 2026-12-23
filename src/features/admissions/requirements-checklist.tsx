'use client'

import { useState } from 'react'
import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'

/** A list parents can tick off as they gather each document (nothing is saved). */
export function RequirementsChecklist({ items }: { items: string[] }) {
    const [checked, setChecked] = useState<boolean[]>(items.map(() => false))
    const toggle = (i: number) => setChecked((prev) => prev.map((v, idx) => (idx === i ? !v : v)))

    return (
        <ul className="flex flex-col divide-y divide-border">
            {items.map((item, i) => (
                <li key={item}>
                    <button
                        type="button"
                        role="checkbox"
                        aria-checked={checked[i]}
                        onClick={() => toggle(i)}
                        className="group flex min-h-11 w-full items-start gap-4 py-3.5 text-left text-[0.98rem] leading-[1.6] text-foreground/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                        <span
                            aria-hidden="true"
                            className={cn(
                                'mt-0.5 grid size-5 shrink-0 place-items-center rounded-md border transition-colors',
                                checked[i] ? 'border-foreground bg-foreground text-background' : 'border-foreground/30 group-hover:border-foreground/60',
                            )}
                        >
                            {checked[i] && <Check className="size-3.5" strokeWidth={3} />}
                        </span>
                        <span className={cn(checked[i] && 'text-foreground/50 line-through decoration-foreground/30')}>{item}</span>
                    </button>
                </li>
            ))}
        </ul>
    )
}
