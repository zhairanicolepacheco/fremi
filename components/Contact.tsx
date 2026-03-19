'use client';

import { useState } from 'react';
import { useLang } from '@/context/LanguageContext';
import styles from './Contact.module.css';

const contactItems = [
  { labelKey: 'ci_email', value: 'fro-fre@outlook.com', href: 'mailto:fro-fre@outlook.com', icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#5CE65C" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg> },
  { labelKey: 'ci_phone', value: '926 04 072', href: 'tel:92604072', icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#5CE65C" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.1 19.79 19.79 0 0 1 1.61 4.52 2 2 0 0 1 3.59 2.34h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.09 6.09l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg> },
  { labelKey: 'ci_loc', value: '6260 Skodje, Møre og Romsdal', href: undefined, icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#5CE65C" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg> },
  { labelKey: 'ci_org', value: '912 166 805', href: undefined, icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#5CE65C" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="14" x="2" y="5" rx="2"/><path d="M2 10h20"/></svg> },
] as const;

export default function Contact() {
  const { lang, t } = useLang();
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => { setSending(false); setSent(true); }, 1000);
  };

  const svcOptions = ['f_svc1', 'f_svc2', 'f_svc3', 'f_svc4', 'f_svc5'] as const;

  return (
    <section className={styles.section} id="contact">
      <div className={`${styles.intro} rv`}>
        <div className={styles.eyebrow}><span className={styles.eyebrowLine} />{t('ct_eyebrow')}</div>
        <h2 className={styles.heading} dangerouslySetInnerHTML={{ __html: t('ct_h') }} />
        <p className={styles.lead}>{t('ct_lead')}</p>
      </div>

      <div className={styles.grid}>
        {/* Form */}
        <form className={`${styles.form} rv`} onSubmit={handleSubmit}>
          <div className={styles.fRow}>
            <div className={styles.fg}><label>{t('f_name')}</label><input type="text" required /></div>
            <div className={styles.fg}><label>{t('f_email')}</label><input type="email" required /></div>
          </div>
          <div className={styles.fRow}>
            <div className={styles.fg}><label>{t('f_phone')}</label><input type="tel" placeholder="+47 000 00 000" /></div>
            <div className={styles.fg}>
              <label>{t('f_service')}</label>
              <select>
                <option value="">{t('f_select_default')}</option>
                {svcOptions.map(k => <option key={k}>{t(k)}</option>)}
              </select>
            </div>
          </div>
          <div className={styles.fg}><label>{t('f_msg')}</label><textarea required /></div>

          {!sent ? (
            <button type="submit" className={styles.submitBtn} disabled={sending}>
              {sending ? t('f_sending') : t('f_submit')}
              {!sending && (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              )}
            </button>
          ) : (
            <div className={styles.thanks}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#5CE65C" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              {t('f_thanks')}
            </div>
          )}
        </form>

        {/* Contact info */}
        <div className={`${styles.infoList} rv`}>
          {contactItems.map(({ labelKey, value, href, icon }) => (
            <div key={labelKey} className={styles.infoItem}>
              <span className={styles.infoIco}>{icon}</span>
              <div>
                <div className={styles.infoLbl}>{t(labelKey as any)}</div>
                <div className={styles.infoVal}>
                  {href ? <a href={href}>{value}</a> : value}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
