'use client';

import Image from 'next/image';
import { useLang } from '@/context/LanguageContext';
import styles from './Services.module.css';

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const navH = document.getElementById('main-nav')?.offsetHeight ?? 68;
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - navH, behavior: 'smooth' });
}

const serviceData = [
  {
    img: 'https://www.fremi.no/uploads/E8cO2PLG/768x0_320x0/magq2kloujkxhgpss__w770__msi___jpg.webp',
    tagKey: 'svc1_tag', titleKey: 'svc1_title', descKey: 'svc1_desc',
    icon: <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#008000" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 22v-4l9-9 4 4-9 9H3z"/><path d="m15 5 4 4"/><path d="m18 2 4 4-7 7-4-4z"/></svg>,
  },
  {
    img: 'https://www.fremi.no/uploads/lkPeefYr/768x0_320x0/dqkk5p88gqmccwzej__w770__msi___jpg.webp',
    tagKey: 'svc2_tag', titleKey: 'svc2_title', descKey: 'svc2_desc',
    icon: <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#008000" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22a8 8 0 0 1-8-8c0-4.314 7-14 8-14s8 9.686 8 14a8 8 0 0 1-8 8z"/><path d="M12 22v-8"/><path d="m9 15 3-3 3 3"/></svg>,
  },
  {
    img: 'https://www.fremi.no/uploads/ISe7tR0N/768x0_320x0/dzmosi5gtj5pawxma__w770__msi___jpg.webp',
    tagKey: 'svc3_tag', titleKey: 'svc3_title', descKey: 'svc3_desc',
    icon: <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#008000" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polygon points="3 11 22 2 13 21 11 13 3 11"/></svg>,
  },
  {
    img: 'https://www.fremi.no/uploads/wjRlBy4N/768x0_320x0/ghkqmgtmrzctke3r8__w770__msi___jpg.webp',
    tagKey: 'svc4_tag', titleKey: 'svc4_title', descKey: 'svc4_desc',
    icon: <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#008000" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M1 3h15v13H1z"/><path d="M16 8h4l3 3v5h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>,
  },
] as const;

export default function Services() {
  const { t } = useLang();

  return (
    <section className={styles.section} id="services">
      <div className={`${styles.top} rv`}>
        <div>
          <div className="eyebrow"><span className="eyebrow-line" />{t('svc_eyebrow')}</div>
          <h2 className={`section-heading ${styles.heading}`}>{t('svc_h')}</h2>
        </div>
        <a href="#contact" className="btn-cta" style={{ flexShrink: 0 }} onClick={e => { e.preventDefault(); scrollToSection('contact'); }}>
          {t('svc_cta')}
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </a>
      </div>

      <div className={styles.grid}>
        {serviceData.map(({ img, tagKey, titleKey, descKey, icon }) => (
          <div key={titleKey} className={`${styles.card} rv`}>
            <div className={styles.imgWrap}>
              <Image className={styles.img} src={img} alt={t(titleKey as any)} fill style={{ objectFit: 'cover' }} />
            </div>
            <div className={styles.body}>
              <div className={styles.row}>
                <span className={styles.ico}>{icon}</span>
                <span className={styles.tag}>{t(tagKey as any)}</span>
              </div>
              <h3>{t(titleKey as any)}</h3>
              <p>{t(descKey as any)}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}