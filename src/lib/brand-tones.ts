/**
 * HDM's three brand colours as card "tones", always used in this order: navy, gold, cyan.
 * `fg` is the heading/icon colour on that background and `text` the body-copy colour.
 * Shared by the Experience and Next Step cards so the rotation is identical everywhere.
 */
export const BRAND_TONES = [
  { bg: "var(--color-primary)", fg: "var(--color-secondary)", text: "var(--color-primary-foreground)" },
  { bg: "var(--color-secondary)", fg: "var(--color-primary)", text: "var(--color-secondary-foreground)" },
  { bg: "var(--color-accent)", fg: "var(--color-primary)", text: "var(--color-accent-foreground)" },
] as const

export const brandTone = (index: number) => BRAND_TONES[index % BRAND_TONES.length]
