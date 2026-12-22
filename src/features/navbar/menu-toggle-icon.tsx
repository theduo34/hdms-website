/** Two-line "menu" glyph (long line over short line). */
export function MenuToggleIcon() {
  return (
    <span aria-hidden="true" className="flex w-4 flex-col items-start gap-1.5">
      <span className="h-0.5 w-4 rounded-full bg-current" />
      <span className="h-0.5 w-2.5 rounded-full bg-current" />
    </span>
  )
}
