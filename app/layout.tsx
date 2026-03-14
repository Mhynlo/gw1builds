import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Toaster } from 'sonner'
import { Analytics } from '@vercel/analytics/next'
import { createClient } from '@/lib/supabase/server'
import { DEMO_MODE_MESSAGE, isDemoMode } from '@/lib/demo/mode'
import { AuthProvider } from '@/components/providers/auth-provider'
import { AuthModalProvider } from '@/components/auth/auth-modal'
import { ThankYouModal } from '@/components/thank-you-modal'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { SITE_URL, SITE_NAME, SITE_DESCRIPTION } from '@/lib/constants'
import { buildWarsFont } from './fonts'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: SITE_NAME,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    'Guild Wars',
    'GW1',
    'builds',
    'skills',
    'character builds',
    'professions',
    'gaming',
  ],
  authors: [{ name: 'GW1 Builds Team' }],
  creator: 'GW1 Builds Team',
  metadataBase: new URL(SITE_URL),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    siteName: SITE_NAME,
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  let profile = null
  let user = null
  const demoMode = isDemoMode()

  if (!demoMode) {
    const supabase = await createClient()
    const { data } = await supabase.auth.getUser()
    user = data.user

    if (user) {
      const { data: profileData } = await supabase
        .from('users')
        .select('*')
        .eq('id', user.id)
        .single()
      profile = profileData
    }
  }

  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable} ${buildWarsFont.variable}`}
    >
      <body className="antialiased min-h-dvh bg-background font-sans dot-grid-subtle flex flex-col">
        <AuthProvider
          initialUser={user}
          initialProfile={profile}
          demoMode={demoMode}
        >
          <AuthModalProvider>
            <Header />
            {demoMode && (
              <div className="border-b border-accent-gold/30 bg-accent-gold/10 px-4 py-2 text-center text-xs text-text-secondary">
                {DEMO_MODE_MESSAGE}
              </div>
            )}
            <main className="pt-16 flex-1">{children}</main>
            <Footer />
            <ThankYouModal />
            <Toaster
              position="bottom-right"
              theme="dark"
              toastOptions={{
                style: {
                  background: 'var(--color-bg-card)',
                  border: '1px solid var(--color-border)',
                  color: 'var(--color-text-primary)',
                },
              }}
            />
          </AuthModalProvider>
        </AuthProvider>
        <Analytics />
      </body>
    </html>
  )
}
