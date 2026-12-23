import { forwardRef, useId } from 'react'
import { cn } from '@/lib/utils'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

interface FieldProps {
    label: string
    error?: boolean
    /** "rounded": soft grey pill fields (Contact form). "default": the standard shadcn look. */
    look?: 'default' | 'rounded'
}

const LABEL = 'text-[11px] font-semibold uppercase tracking-[0.14em] text-foreground/75'

/**
 * Pill fields: soft grey with no visible border; on focus the field turns white with a gold border
 * and a faint gold glow (no dark ring). Works for inputs (focus-visible) and the select trigger (focus).
 */
const ROUNDED_BASE =
    'border border-transparent bg-muted text-[0.95rem] text-foreground shadow-none outline-none transition-[background-color,border-color,box-shadow] duration-200 placeholder:text-foreground/45 hover:bg-muted/70 ' +
    'focus:bg-background focus:border-secondary focus:ring-[3px] focus:ring-secondary/25 focus:ring-offset-0 ' +
    'focus-visible:bg-background focus-visible:border-secondary focus-visible:ring-[3px] focus-visible:ring-secondary/25 focus-visible:ring-offset-0'
const ROUNDED_FIELD = `${ROUNDED_BASE} h-12 rounded-full px-5`
const ROUNDED_TEXTAREA = `${ROUNDED_BASE} rounded-3xl px-5 py-4`

export const FormInput = forwardRef<HTMLInputElement, React.ComponentProps<'input'> & FieldProps>(
    ({ label, error, look = 'default', className, type, id, ...props }, ref) => {
        const autoId = useId()
        const fieldId = id ?? autoId
        return (
            <div className="min-w-0 flex flex-col gap-2">
                <label htmlFor={fieldId} className={LABEL}>{label}</label>
                <Input
                    ref={ref}
                    id={fieldId}
                    type={type}
                    aria-invalid={error || undefined}
                    className={cn(
                        look === 'rounded' && ROUNDED_FIELD,
                        type === 'date' && '[&::-webkit-calendar-picker-indicator]:ml-auto [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-60',
                        error && 'border-destructive focus-visible:ring-destructive/30',
                        className,
                    )}
                    {...props}
                />
            </div>
        )
    },
)
FormInput.displayName = 'FormInput'

interface FormSelectProps extends FieldProps {
    value?: string
    onValueChange?: (value: string) => void
    placeholder?: string
    options: string[]
    disabled?: boolean
    className?: string
}

export function FormSelect({
    label,
    error,
    look = 'default',
    value,
    onValueChange,
    placeholder = 'Select an option',
    options,
    disabled,
    className,
}: FormSelectProps) {
    const fieldId = useId()
    return (
        <div className="flex flex-col gap-2">
            <label htmlFor={fieldId} className={LABEL}>{label}</label>
            <Select value={value} onValueChange={onValueChange} disabled={disabled}>
                <SelectTrigger
                    id={fieldId}
                    aria-invalid={error || undefined}
                    className={cn(
                        look === 'rounded' && cn(ROUNDED_FIELD, 'w-full data-[size=default]:h-12'),
                        error && 'border-destructive focus:ring-destructive/30',
                        className,
                    )}
                >
                    <SelectValue placeholder={placeholder} />
                </SelectTrigger>
                <SelectContent className={cn(look === 'rounded' && 'rounded-2xl')}>
                    {options.map((opt) => (
                        <SelectItem key={opt} value={opt} className={cn(look === 'rounded' && 'rounded-xl py-2.5')}>
                            {opt}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>
    )
}

export function FormTextarea({
    label,
    error,
    look = 'default',
    className,
    id,
    ...props
}: React.ComponentProps<'textarea'> & FieldProps) {
    const autoId = useId()
    const fieldId = id ?? autoId
    return (
        <div className="flex flex-col gap-2">
            <label htmlFor={fieldId} className={LABEL}>{label}</label>
            <Textarea
                id={fieldId}
                aria-invalid={error || undefined}
                className={cn(
                    'min-h-[100px] resize-y',
                    look === 'rounded' && ROUNDED_TEXTAREA,
                    error && 'border-destructive focus-visible:ring-destructive/30',
                    className,
                )}
                {...props}
            />
        </div>
    )
}
