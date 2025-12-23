import type { Metadata } from 'next'
import './globals.css'
import Header from './components/Header'
import Footer from './components/Footer'

export const metadata: Metadata = {
  title: 'Rajput Traders Stone Suppliers - Stone Crushing Plant & Bajri Supplier',
  description: 'Professional stone crushing plant and bajri supplier. Heavy machinery, industrial crushing solutions, and quality construction materials.',
  keywords: 'stone crusher, bajri supplier, heavy machinery, construction materials, industrial crushing',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-gray-900 text-white">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  )
}