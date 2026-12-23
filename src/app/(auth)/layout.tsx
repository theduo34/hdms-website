import type { Metadata } from 'next'

/** Sign-in pages stay out of search results. */
export const metadata: Metadata = { robots: { index: false, follow: false } }

// Auth layout — no site navbar/footer, clean slate for the login page
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
