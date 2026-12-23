import { expectations } from './contact'

/** "What to expect": three short points as plain text with thin lines between them. */
export function ContactExpectations() {
    return (
        <div>
            <h3 className="mb-2 font-display text-[1.5rem] font-bold text-foreground">What to expect</h3>
            <ul className="divide-y divide-foreground/10">
                {expectations.map((item) => (
                    <li key={item.title} className="py-5">
                        <p className="mb-1 font-heading text-[1.05rem] font-semibold text-foreground">{item.title}</p>
                        <p className="text-[0.95rem] leading-relaxed text-foreground/70">{item.body}</p>
                    </li>
                ))}
            </ul>
        </div>
    )
}
