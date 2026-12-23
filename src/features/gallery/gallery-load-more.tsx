import { Loader2 } from 'lucide-react'

interface Props {
    shown: number
    total: number
    /** "photos", "videos", "events" */
    noun: string
    hasMore: boolean
    loadingMore: boolean
    onLoadMore: () => void
}

/** "Showing 12 of 40 photos" and a Load More button, shared by every gallery grid. */
export function GalleryLoadMore({ shown, total, noun, hasMore, loadingMore, onLoadMore }: Props) {
    return (
        <div className="mt-12 flex flex-col items-center gap-4">
            <p className="text-[12px] uppercase tracking-[0.14em] text-foreground/60" aria-live="polite">
                Showing {shown} of {total} {noun}
            </p>
            {hasMore && (
                <button
                    type="button"
                    onClick={onLoadMore}
                    disabled={loadingMore}
                    className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-primary px-8 text-[12px] font-bold uppercase tracking-[0.14em] text-primary-foreground transition-colors duration-200 hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {loadingMore ? (
                        <>
                            <Loader2 className="size-4 animate-spin" aria-hidden="true" /> Loading…
                        </>
                    ) : (
                        `Load More ${noun.charAt(0).toUpperCase()}${noun.slice(1)}`
                    )}
                </button>
            )}
        </div>
    )
}
