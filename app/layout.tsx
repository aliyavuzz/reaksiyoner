import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import './globals.css'

export const metadata: Metadata = {
  title: 'Reaksiyoner',
  description: 'Düşüncenin süratle geçtiği, kelimelerin ağırlığını koruduğu bir alan.',
  icons: { icon: '/icon.svg' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body>
        <header className="site-header">
          <div className="site-header-inner">
            <Link href="/" className="site-logo">
              <Image src="/icon.svg" alt="Reaksiyoner" width={44} height={44} />
              <div className="site-logo-text">
                <span className="site-logo-name">Reaksiyoner</span>
                <span className="site-logo-tagline">Düşünce · Analiz · Yorum</span>
              </div>
            </Link>
            <nav className="site-nav">
              <Link href="/">Yazılar</Link>
              <Link href="/">Köşe</Link>
              <Link href="/">Analiz</Link>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="site-footer">
          <div className="site-footer-inner">
            <span>© 2026 Reaksiyoner</span>
            <span>Hakikat acelesi olmaz.</span>
          </div>
        </footer>
      </body>
    </html>
  )
}
