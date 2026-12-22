/** Placeholder while an event album loads. */
export function AlbumSkeleton() {
    return (
        <div className="flex min-h-screen w-full flex-col" aria-busy="true" aria-label="Loading album">
            <div className="h-[55vh] min-h-[400px] animate-pulse bg-muted" />
            <div className="site-container page-section">
                <div className="mb-12 max-w-[560px] space-y-4">
                    <div className="h-3 w-32 animate-pulse rounded bg-muted" />
                    <div className="h-5 animate-pulse rounded bg-muted" />
                    <div className="h-5 w-4/5 animate-pulse rounded bg-muted" />
                </div>
                <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
                    {Array.from({ length: 9 }).map((_, i) => (
                        <div
                            key={i}
                            className="mb-4 break-inside-avoid animate-pulse rounded-xl bg-muted"
                            style={{ height: `${200 + (i % 3) * 80}px`, animationDelay: `${i * 60}ms` }}
                        />
                    ))}
                </div>
            </div>
        </div>
    )
}
