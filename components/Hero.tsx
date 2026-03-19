'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { useLang } from '@/context/LanguageContext';
import styles from './Hero.module.css';

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const navH = document.getElementById('main-nav')?.offsetHeight ?? 68;
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - navH, behavior: 'smooth' });
}

const INTERVAL = 5500;

const slides = [
  { src: 'https://www.fremi.no/uploads/mkc7hQAg/ac3hx2tgbwwabwyry__w1440__msi___jpg.jpg', alt: 'Fremi excavation project', label: 'Excavation Projects', num: '01' },
  { src: 'https://www.fremi.no/uploads/gVk1O18U/qccbhgfrkazrd2ifx__w1440__msi___jpg.jpg', alt: 'Fremi machinery at work',  label: 'Site Work',          num: '02' },
];

export default function Hero() {
  const { t } = useLang();
  const [cur, setCur] = useState(0);
  const autoRef   = useRef<ReturnType<typeof setInterval> | null>(null);
  const progRefs  = useRef<(HTMLDivElement | null)[]>([]);

  const startProgress = (idx: number) => {
    const el = progRefs.current[idx];
    if (!el) return;
    el.style.transition = 'none';
    el.style.width = '0%';
    requestAnimationFrame(() => requestAnimationFrame(() => {
      el.style.transition = `width ${INTERVAL}ms linear`;
      el.style.width = '100%';
    }));
  };

  const stopProgress = (idx: number) => {
    const el = progRefs.current[idx];
    if (!el) return;
    el.style.transition = 'none';
    el.style.width = '0%';
  };

  const goTo = (n: number) => {
    stopProgress(cur);
    const next = (n + slides.length) % slides.length;
    setCur(next);
    startProgress(next);
  };

  const resetAuto = (next?: number) => {
    if (autoRef.current) clearInterval(autoRef.current);
    autoRef.current = setInterval(() => {
      setCur(c => {
        const n = (c + 1) % slides.length;
        stopProgress(c);
        startProgress(n);
        return n;
      });
    }, INTERVAL);
  };

  useEffect(() => {
    startProgress(0);
    resetAuto();
    return () => { if (autoRef.current) clearInterval(autoRef.current); };
  }, []);

  const handleMouseEnter = () => {
    if (autoRef.current) clearInterval(autoRef.current);
    const el = progRefs.current[cur];
    if (el) el.style.transition = 'none';
  };

  const handleMouseLeave = () => {
    startProgress(cur);
    resetAuto();
  };

  // Touch swipe
  const touchStart = useRef(0);

  return (
    <section className={styles.hero} id="home">
      {/* Carousel images */}
      <div
        className={styles.carousel}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onTouchStart={e => { touchStart.current = e.touches[0].clientX; }}
        onTouchEnd={e => {
          const dx = touchStart.current - e.changedTouches[0].clientX;
          if (Math.abs(dx) > 40) { goTo(cur + (dx > 0 ? 1 : -1)); resetAuto(); }
        }}
      >
        <div className={styles.track} style={{ transform: `translateX(-${cur * 100}%)` }}>
          {slides.map((s, i) => (
            <div key={i} className={styles.slide}>
              <Image
                src={s.src}
                alt={s.alt}
                fill
                style={{ objectFit: 'cover', filter: 'brightness(0.52) saturate(0.7)' }}
                priority={i === 0}
              />
              <div className={styles.overlay} />
            </div>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className={styles.content}>
        <div className={styles.eyebrow}>
          <span className={styles.pulseDot} />
          {t('hero_location')}
        </div>

        <h1>
          {t('hero_h1a')}<br />
          <span className={styles.outline}>{t('hero_h1b')}</span><br />
          {t('hero_h1c')}
        </h1>

        <p className={styles.sub}>{t('hero_sub')}</p>

        <div className={styles.btns}>
          <a href="#contact" className={styles.btnPrimary} onClick={e => { e.preventDefault(); scrollToSection('contact'); }}>
            {t('hero_cta1')}
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </a>
          <a href="#services" className={styles.btnSecondary} onClick={e => { e.preventDefault(); scrollToSection('services'); }}>
            {t('hero_cta2')}
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 9l-7 7-7-7"/></svg>
          </a>
        </div>

        <div className={styles.meta}>
          {[
            { href: 'mailto:fro-fre@outlook.com', label: 'fro-fre@outlook.com', icon: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg> },
            { href: 'tel:92604072',               label: '926 04 072',          icon: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.1 19.79 19.79 0 0 1 1.61 4.52 2 2 0 0 1 3.59 2.34h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.09 6.09l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg> },
            { href: undefined,                    label: '6260 Skodje',         icon: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg> },
          ].map(({ href, label, icon }) =>
            href
              ? <a key={label} href={href} className={styles.metaItem}><span className={styles.metaIcon}>{icon}</span>{label}</a>
              : <span key={label} className={styles.metaItem}><span className={styles.metaIcon}>{icon}</span>{label}</span>
          )}
        </div>
      </div>

      {/* Bottom strip */}
      <div className={styles.strip}>
        <div className={styles.stripSlides}>
          {slides.map((s, i) => (
            <button
              key={i}
              className={`${styles.stripItem} ${i === cur ? styles.active : ''}`}
              onClick={() => { goTo(i); resetAuto(); }}
            >
              <span className={styles.stripNum}>{s.num}</span>
              <span>{s.label}</span>
              <div
                className={styles.progress}
                ref={el => { progRefs.current[i] = el; }}
              />
            </button>
          ))}
        </div>
        <div className={styles.stripArrows}>
          <button className={styles.arr} onClick={() => { goTo(cur - 1); resetAuto(); }} aria-label="Previous">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
          </button>
          <button className={styles.arr} onClick={() => { goTo(cur + 1); resetAuto(); }} aria-label="Next">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6"/></svg>
          </button>
        </div>
      </div>
    </section>
  );
}