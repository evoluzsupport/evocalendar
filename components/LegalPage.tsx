import type { ReactNode } from 'react';
import '@/app/landing.css';
import { FOOTER_LINKS } from './SiteFooter';

export const LAST_UPDATED = '2 December 2026';

/** Layout shared by the public Privacy Policy and Terms of Service pages (no sign-in needed). */
export default function LegalPage({ title, intro, children }: { title: string; intro: string; children: ReactNode }) {
  return (
    <div className="lp">
      <header className="lp-nav">
        <a className="lp-brand" href="/" aria-label="OneCalendar"><img src="/logo.png" alt="OneCalendar" /></a>
        <a className="lp-btn ghost" href="/">Back to home</a>
      </header>
      <main className="lp-legal">
        <h1>{title}</h1>
        <p className="lp-updated">Last updated: {LAST_UPDATED}</p>
        <p>{intro}</p>
        {children}
      </main>
      <footer className="lp-foot">
        <span>© {new Date().getFullYear()} OneCalendar</span>
        <nav className="lp-foot-links" aria-label="Footer">
          <a href={FOOTER_LINKS.home}>Home</a>
          <a href={FOOTER_LINKS.privacy}>Privacy Policy</a>
          <a href={FOOTER_LINKS.terms}>Terms of Service</a>
        </nav>
      </footer>
    </div>
  );
}
