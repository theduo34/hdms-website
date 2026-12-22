export function EventSkeleton({ i }: { i: number }) {
    return (
        <div className="w-full min-w-0" style={{ animationDelay: `${i * 80}ms` }}>
            <div className="aspect-[3/2] w-full animate-pulse rounded-2xl bg-muted" />
            <div className="space-y-2.5 pt-4">
                <div className="h-3 w-24 animate-pulse rounded-full bg-muted" />
                <div className="h-5 w-full animate-pulse rounded bg-muted" />
                <div className="h-3.5 w-4/5 animate-pulse rounded bg-muted" />
            </div>
        </div>
    )
}
