import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";

import "./globals.css";
import Providers from "@/components/providers";
import Header from "@/components/header";
import Footer from "@/components/footer";

import { cn } from '@/lib/utils'
import { siteDescription, siteUrl } from '@/lib/site'

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' })
const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif'
})

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Ahmet Ahmedov | Full-stack engineer',
    template: '%s | Ahmet Ahmedov'
  },
  description: siteDescription,
  authors: [{ name: 'Ahmet Ahmedov', url: siteUrl }],
  openGraph: {
    type: 'website',
    url: siteUrl,
    siteName: 'Ahmet Ahmedov',
    title: 'Ahmet Ahmedov | Full-stack engineer',
    description: siteDescription,
    locale: 'en_US'
  },
  twitter: {
    card: 'summary_large_image',
    creator: '@0xahmedov'
  }
};

export default function RootLayout({
                                     children,
                                   }: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn('flex min-h-screen flex-col font-sans antialiased', inter.variable, playfair.variable)}
      >
      <Providers>
        <Header/>
        <main className="grow">
          {children}
        </main>
        <Footer/>
      </Providers>
      </body>
    </html>
  );
}
