'use client';

import { useEffect, useState } from 'react';
import { useLang } from '@/context/LanguageContext';
import styles from './Navbar.module.css';

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const navH = document.getElementById('main-nav')?.offsetHeight ?? 68;
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - navH, behavior: 'smooth' });
}

export default function Navbar() {
  const { lang, setLang, t } = useLang();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav id="main-nav" className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      {/* Logo */}
      <a href="#home" className={styles.logo} onClick={e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
        <span className={styles.logoSq}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 22v-4l9-9 4 4-9 9H3z"/><path d="m15 5 4 4"/><path d="m18 2 4 4-7 7-4-4z"/>
          </svg>
        </span>
        Fremi
      </a>

      {/* Nav links */}
      <ul className={styles.links}>
        {[
          { key: 'nav_services', section: 'services' },
          { key: 'nav_about',    section: 'about' },
          { key: 'nav_contact',  section: 'contact' },
        ].map(({ key, section }) => (
          <li key={key}>
            <a href={`#${section}`} onClick={e => { e.preventDefault(); scrollToSection(section); }}>
              {t(key as any)}
            </a>
          </li>
        ))}
      </ul>

      {/* Right controls */}
      <div className={styles.right}>
        {/* Language toggle */}
        <div className={styles.langBtn}>
          <button className={`${styles.langOpt} ${lang === 'en' ? styles.active : ''}`} onClick={() => setLang('en')}>EN</button>
          <span className={styles.langDiv} />
          <button className={`${styles.langOpt} ${lang === 'no' ? styles.active : ''}`} onClick={() => setLang('no')}>NO</button>
        </div>

        {/* Phone */}
        <a href="tel:92604072" className="btn-ghost">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.1 19.79 19.79 0 0 1 1.61 4.52 2 2 0 0 1 3.59 2.34h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.09 6.09l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
          </svg>
          926 04 072
        </a>

        {/* CTA */}
        <a href="#contact" className="btn-cta" onClick={e => { e.preventDefault(); scrollToSection('contact'); }}>
          {t('nav_cta')}
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </a>
      </div>
    </nav>
  );
}
