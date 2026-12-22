/** Empty-state line for a gallery grid. */
export function GalleryEmpty({ children }: { children: React.ReactNode }) {
    return <p className="py-24 text-center text-[0.95rem] text-foreground/70">{children}</p>
}
