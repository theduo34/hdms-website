const HEIGHTS = ['h-56', 'h-72', 'h-48', 'h-64', 'h-80', 'h-52']

export function PhotoSkeleton({ i }: { i: number }) {
    return (
        <div
            className={`mb-4 w-full break-inside-avoid animate-pulse rounded-xl bg-muted ${HEIGHTS[i % HEIGHTS.length]}`}
            style={{ animationDelay: `${i * 60}ms` }}
        />
    )
}
