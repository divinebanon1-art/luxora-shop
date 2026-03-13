import type { PropsWithChildren } from 'react'
import { Footer } from './Footer'
import { Navbar } from './Navbar'

export const Layout = ({ children }: PropsWithChildren) => (
  <div className="min-h-screen bg-white text-ink">
    <Navbar />
    <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">{children}</main>
    <Footer />
  </div>
)
