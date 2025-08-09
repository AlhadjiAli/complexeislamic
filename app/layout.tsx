// layout.tsx

import './globals.css';

import type React from 'react';

import type { Metadata } from 'next';
import {
  Amiri,
  Inter,
} from 'next/font/google';

import { AuthProvider } from '@/components/auth-provider';
import { PreloadResources } from '@/components/preload-resources';
import { ThemeProvider } from '@/components/theme-provider';
import { Toaster } from '@/components/ui/toaster';

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const amiri = Amiri({
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  variable: "--font-amiri",
})

export const metadata: Metadata = {
  title: "Groupe Scolaire Bilingue La Réforme",
  description: "Complexe éducatif islamique moderne à Kousseri, Cameroun - Maternelle, Primaire, Secondaire",
  keywords: "école islamique, Kousseri, Cameroun, éducation, maternelle, primaire, secondaire",
  authors: [{ name: "Alhadji Ali G." }],
  openGraph: {
    title: "Complexe Islamique - Kousseri",
    description: "Excellence académique et valeurs islamiques authentiques",
    type: "website",
    locale: "fr_FR",
  },
    generator: '2ag.web'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        {/* DNS prefetch for external domains */}
        <link rel="dns-prefetch" href="//fonts.googleapis.com" />
        <link rel="dns-prefetch" href="//fonts.gstatic.com" />

        {/* Preconnect to critical domains */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

        {/* Accessibility improvements */}
        <meta name="theme-color" content="#16a34a" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
      </head>
      <body className={`${inter.variable} ${amiri.variable} font-sans`}>
        <PreloadResources images={["/logo.png", "/placeholder.svg?height=800&width=1400"]} />
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          <AuthProvider>
            <div id="skip-link" className="sr-only">
              <a href="#main-content" className="skip-link">
                Aller au contenu principal
              </a>
            </div>
            {children}
            <Toaster />
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
