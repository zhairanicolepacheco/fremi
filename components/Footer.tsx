'use client';

import { useLang } from '@/context/LanguageContext';
import styles from './Footer.module.css';

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const navH = document.getElementById('main-nav')?.offsetHeight ?? 68;
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - navH, behavior: 'smooth' });
}

export default function Footer() {
  const { t } = useLang();
  return (
    <footer className={styles.footer}>
      <span className={styles.logo}>Fremi</span>
      <span className={styles.meta}>Fremi v/ Frode Fremmerlid &nbsp;·&nbsp; Org.nr 912 166 805 &nbsp;·&nbsp; 6260 Skodje</span>
      <div className={styles.links}>
        <a href="/personvern">{t('footer_privacy')}</a>
        <a href="#contact" onClick={e => { e.preventDefault(); scrollToSection('contact'); }}>{t('footer_contact')}</a>
      </div>
    </footer>
  );
}
