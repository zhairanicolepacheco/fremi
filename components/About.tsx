'use client';

import { useLang } from '@/context/LanguageContext';
import styles from './About.module.css';

const pillars = [
  {
    hKey: 'p1_h', pKey: 'p1_p',
    icon: <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#008000" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
  },
  {
    hKey: 'p2_h', pKey: 'p2_p',
    icon: <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#008000" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
  },
  {
    hKey: 'p3_h', pKey: 'p3_p',
    icon: <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#008000" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
  },
] as const;

const stats = [
  { n: '20+', lKey: 'stat1' },
  { n: '100%', lKey: 'stat2' },
  { n: '★★★★★', lKey: 'stat3' },
  { n: 'M&R', lKey: 'stat4' },
] as const;

export default function About() {
  const { t } = useLang();

  return (
    <section className={styles.section} id="about">
      <div className={styles.grid}>
        {/* Visual panel */}
        <div className={`${styles.panel} rv`}>
          <div className={styles.statGrid}>
            {stats.map(({ n, lKey }) => (
              <div key={lKey} className={styles.statBox}>
                <div className={styles.statNum}>{n}</div>
                <div className={styles.statLbl}>{t(lKey as any)}</div>
              </div>
            ))}
          </div>
          <div className={styles.qCard}>
            <span className={styles.qMark}>"</span>
            <p>{t('quote_text')}</p>
            <span className={styles.qSig}>{t('quote_sig')}</span>
          </div>
        </div>

        {/* Text */}
        <div className="rv">
          <div className="eyebrow"><span className="eyebrow-line" />{t('about_eyebrow')}</div>
          <h2 className={`section-heading ${styles.heading}`}
            dangerouslySetInnerHTML={{ __html: t('about_h') }} />
          <p className="section-lead">{t('about_lead')}</p>
          <div className={styles.pillars}>
            {pillars.map(({ hKey, pKey, icon }) => (
              <div key={hKey} className={styles.pillar}>
                <span className={styles.picoIcon}>{icon}</span>
                <div>
                  <h4>{t(hKey as any)}</h4>
                  <p>{t(pKey as any)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
