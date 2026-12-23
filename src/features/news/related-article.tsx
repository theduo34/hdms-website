import { NewsCard } from './news-card'
import type { Post } from './news'

/** A "You might also like" card: the same card as the news grid, for consistency. */
export function RelatedCard({ post }: { post: Post }) {
    return <NewsCard post={post} />
}
