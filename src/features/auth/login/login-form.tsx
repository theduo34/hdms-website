'use client'

import { useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { createClient } from '@/lib/supabase/client'
import { ArrowLeft, Eye, EyeOff, AlertCircle } from 'lucide-react'
import Link from 'next/link'
import {
  Form, FormControl, FormField, FormItem, FormLabel, FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { SchoolLogo } from '@/components/layout/school-logo'
import { headingStyle } from '@/styles/font'

const loginSchema = z.object({
  email:    z.string().email('Enter a valid email address'),
  password: z.string().min(1, 'Password is required'),
})

type LoginValues = z.infer<typeof loginSchema>

export function LoginForm({ token }: { token: string }) {
  const router       = useRouter()
  const searchParams = useSearchParams()
  const errorParam   = searchParams.get('error')

  const [showPassword, setShowPassword]   = useState(false)
  const [serverError, setServerError]     = useState<string | null>(
    errorParam === 'not_admin'    ? 'This account does not have access.' :
    errorParam === 'not_verified' ? 'Your account is pending verification.' :
    null,
  )

  const form = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  })

  const { isSubmitting } = form.formState

  async function onSubmit(values: LoginValues) {
    setServerError(null)

    const supabase = createClient()

    const { error: signInError } = await supabase.auth.signInWithPassword({
      email:    values.email.trim().toLowerCase(),
      password: values.password,
    })

    if (signInError) {
      setServerError(
        signInError.message === 'Invalid login credentials'
          ? 'Incorrect email or password.'
           : 'We could not sign you in. Check your details and try again.',
      )
      return
    }

    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      setServerError('Authentication failed. Please try again.')
      return
    }

    localStorage.setItem('hdm_login_url', `/login/${token}`)
    sessionStorage.setItem('hdm_admin_session', '1')
    router.push(`/admin/${token}`)
    router.refresh()
  }

  return (
    <div className="min-h-screen flex">

      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-between p-12 xl:p-16 bg-primary relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-[0.07] bg-secondary -translate-y-1/2 translate-x-1/2 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full opacity-[0.07] bg-secondary translate-y-1/2 -translate-x-1/2 pointer-events-none" />

        <div className="relative z-10">
          <SchoolLogo size="lg" showName />
        </div>

        <div className="relative z-10 space-y-6">
          <div className="w-10 h-px bg-secondary" />
          <blockquote
            className="text-3xl xl:text-4xl font-black italic leading-tight text-primary-foreground"
            style={headingStyle}
          >
            Nurturing minds,<br />shaping futures.
          </blockquote>
          <p className="text-primary-foreground/50 text-sm leading-relaxed max-w-xs">
            HDM Heaven&apos;s Dew Montessori — Koforidua, Ghana.
            A community grounded in Faith, Diligence and Excellence.
          </p>
        </div>

        <div className="relative z-10 flex items-center gap-3">
          {['Faith', 'Diligence', 'Excellence'].map((word, i) => (
            <span key={word} className="flex items-center gap-3">
              <span className="text-secondary text-xs font-bold uppercase tracking-widest">{word}</span>
              {i < 2 && <span className="text-primary-foreground/20 text-sm">·</span>}
            </span>
          ))}
        </div>
      </div>

      {/* Right panel */}
      <div className="flex min-h-screen flex-1 flex-col rounded-t-[2rem] bg-background px-5 py-6 md:px-10 md:py-8 lg:rounded-l-[2.5rem] lg:rounded-t-none">
        <div className="flex shrink-0 items-center justify-between md:px-4 xl:px-10">
          <div className="flex items-center gap-3">
            <SchoolLogo size="md" />
            <div className="hidden sm:block">
              <p className="font-bold text-sm leading-none text-foreground">HDM Heaven&apos;s Dew Montessori</p>
              <p className="mt-1 text-xs text-muted-foreground">Koforidua, Ghana</p>
            </div>
          </div>
          <Link
            href="/"
            className="group inline-flex items-center gap-2 rounded-full border border-border/70 bg-muted/35 px-3.5 py-2 text-xs font-medium text-foreground transition-[color,background-color,border-color] duration-200 hover:border-primary/30 hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" />
            <span>Back to HDM</span>
          </Link>
        </div>

        <div className="flex flex-1 items-center justify-center py-14">
          <div className="w-full max-w-md space-y-8">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-primary/55">HDM Administration</p>
              <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">Welcome back</h1>
              <p className="mt-2 text-sm text-muted-foreground">Sign in to manage the HDM Heaven&apos;s Dew Montessori website.</p>
            </div>

          {serverError && (
            <div role="alert" className="flex items-start gap-3 rounded-lg border border-destructive/20 bg-destructive/5 p-4">
              <AlertCircle aria-hidden="true" className="w-4 h-4 text-destructive mt-0.5 shrink-0" />
              <p aria-live="polite" className="text-sm text-destructive">{serverError}</p>
            </div>
          )}

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email address</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        type="email"
                        autoComplete="email"
                        placeholder="you@hdm.edu.gh"
                        disabled={isSubmitting}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Input
                          {...field}
                          type={showPassword ? 'text' : 'password'}
                          autoComplete="current-password"
                          placeholder="••••••••"
                          disabled={isSubmitting}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword((v) => !v)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                          aria-label={showPassword ? 'Hide password' : 'Show password'}
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full"
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Signing in…
                  </span>
                ) : 'Sign in'}
              </Button>
            </form>
          </Form>

          </div>
        </div>

        <div className="flex shrink-0 items-center justify-between gap-4 px-1 text-xs text-muted-foreground/55 md:px-4 xl:px-10">
          <p>© {new Date().getFullYear()} HDM Heaven&apos;s Dew Montessori</p>
          <Link href="/contact" className="hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Contact Us</Link>
        </div>
      </div>
    </div>
  )
}
