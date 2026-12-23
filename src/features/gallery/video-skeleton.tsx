export function VideoSkeleton({ i }: { i: number }) {
    return (
        <div className="w-full min-w-0" style={{ animationDelay: `${i * 60}ms` }}>
            <div className="aspect-video w-full animate-pulse rounded-xl bg-muted" />
            <div className="space-y-2 pt-3">
                <div className="h-4 w-full animate-pulse rounded bg-muted" />
                <div className="h-3 w-2/3 animate-pulse rounded bg-muted" />
            </div>
        </div>
    )
}
