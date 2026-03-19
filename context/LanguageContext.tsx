'use client';

import { createContext, useContext, useState, ReactNode } from 'react';

export type Lang = 'en' | 'no';

const translations = {
  en: {
    nav_services: 'Services',
    nav_about: 'About',
    nav_contact: 'Contact',
    nav_cta: 'Get a Quote',
    hero_location: 'Møre og Romsdal, Norway',
    hero_h1a: 'Trusted',
    hero_h1b: 'Earthworks',
    hero_h1c: 'Contractor',
    hero_sub: 'Professional excavation, drainage, and mass transport — delivered on time, to the agreed price, with quality that lasts.',
    hero_cta1: 'Get a Free Quote',
    hero_cta2: 'Our Services',
    svc_eyebrow: 'What We Do',
    svc_h: 'Our Services',
    svc_cta: 'Request a Service',
    svc1_tag: 'Groundwork',
    svc1_title: 'Excavation',
    svc1_desc: 'We handle all aspects of foundation work and excavation — grading for foundations, trenching for water and sewer pipes. A trusted partner for ground and concrete work.',
    svc2_tag: 'Protection',
    svc2_title: 'Drainage',
    svc2_desc: 'Proper drainage around your building prevents moisture and condensation damage. We ensure water is directed away correctly, protecting your foundation for the long term.',
    svc3_tag: 'Site Prep',
    svc3_title: 'Site Excavation',
    svc3_desc: 'Great results start with great groundwork. All site excavations are carried out to Norwegian Standards, backed by years of hands-on field experience.',
    svc4_tag: 'Logistics',
    svc4_title: 'Mass Transport',
    svc4_desc: 'We efficiently remove surplus material from site after excavation, and supply soil, stone, and gravel on demand. Contact us for pricing and availability.',
    stat1: 'Years of experience',
    stat2: 'Norwegian Standard',
    stat3: 'Client references',
    stat4: 'Serving Møre og Romsdal',
    quote_text: 'We are highly flexible and tailor solutions to each client. All work is carried out professionally and to the highest standard — using quality materials from trusted suppliers.',
    quote_sig: '— Frode Fremmerlid, Owner · Fremi · Org.nr 912 166 805',
    about_eyebrow: 'About Us',
    about_h: 'Why Choose Fremi?',
    about_lead: 'Fremi v/ Frode Fremmerlid delivers excavation and contracting services for private and commercial clients across Møre og Romsdal. Flexible, transparent, and always keeping you informed.',
    p1_h: 'Let the Experts Handle It',
    p1_p: 'To ensure the job is done right and avoid costly surprises, always rely on qualified professionals with real field experience.',
    p2_h: 'On Time, On Budget',
    p2_p: "We honour our commitments — agreed timelines, agreed pricing. You're kept updated every step of the way, with zero hidden costs.",
    p3_h: 'Tailored to You',
    p3_p: 'We assess your needs and craft a solution both parties are satisfied with — no off-the-shelf approach, just the right fit.',
    ct_eyebrow: 'Get In Touch',
    ct_h: "Let's Talk About Your Project",
    ct_lead: "No obligation, no pressure. Fill in the form or reach us directly — we're always happy to chat.",
    f_name: 'Your Name *',
    f_email: 'Email *',
    f_phone: 'Phone',
    f_service: 'Service',
    f_select_default: 'Select a service…',
    f_svc1: 'Excavation',
    f_svc2: 'Drainage',
    f_svc3: 'Site Excavation',
    f_svc4: 'Mass Transport',
    f_svc5: 'Other',
    f_msg: 'Message *',
    f_submit: 'Send Message',
    f_sending: 'Sending…',
    f_thanks: "Thank you! We'll be in touch shortly.",
    ci_email: 'Email',
    ci_phone: 'Phone',
    ci_loc: 'Location',
    ci_org: 'Org. Number',
    footer_privacy: 'Privacy Policy',
    footer_contact: 'Contact',
  },
  no: {
    nav_services: 'Tjenester',
    nav_about: 'Om oss',
    nav_contact: 'Kontakt',
    nav_cta: 'Få tilbud',
    hero_location: 'Møre og Romsdal, Norge',
    hero_h1a: 'Pålitelig',
    hero_h1b: 'Maskinentreprenør',
    hero_h1c: 'Du kan stole på',
    hero_sub: 'Profesjonell graving, drenering og massetransport — levert til avtalt tid, til avtalt pris og med høy kvalitet.',
    hero_cta1: 'Få gratis tilbud',
    hero_cta2: 'Se tjenester',
    svc_eyebrow: 'Hva vi gjør',
    svc_h: 'Våre tjenester',
    svc_cta: 'Be om tjeneste',
    svc1_tag: 'Grunnarbeid',
    svc1_title: 'Graving',
    svc1_desc: 'Vi utfører alt innen grunnarbeid og graving — planering for grunnmur, grøfter for vann- og avløpsrør. En solid aktør innen grunn- og betongarbeid.',
    svc2_tag: 'Beskyttelse',
    svc2_title: 'Drenering',
    svc2_desc: 'God drenering rundt huset hindrer fukt- og kondensskader i grunnmuren. Vi sørger for at vannet ledes riktig vekk og beskytter grunnmuren din.',
    svc3_tag: 'Tomtearbeid',
    svc3_title: 'Tomteutgraving',
    svc3_desc: 'Gode resultater krever godt grunnarbeid. Vi utfører all tomteutgraving i henhold til Norsk Standard med lang erfaring i faget.',
    svc4_tag: 'Logistikk',
    svc4_title: 'Massetransport',
    svc4_desc: 'Vi sørger for at overskuddsmasse etter graving fraktes vekk. Vi skaffer også jord, stein og singel ved behov. Ta kontakt for priser.',
    stat1: 'Års erfaring',
    stat2: 'Norsk Standard',
    stat3: 'Gode referanser',
    stat4: 'Betjener Møre og Romsdal',
    quote_text: 'Vi er svært fleksible og skreddersyr løsninger tilpasset våre kunder. Alt arbeid utføres profesjonelt og med svært høy standard — med materialer av høy kvalitet fra kjente leverandører.',
    quote_sig: '— Frode Fremmerlid, Daglig leder · Fremi · Org.nr 912 166 805',
    about_eyebrow: 'Om oss',
    about_h: 'Hvorfor velge Fremi?',
    about_lead: 'Fremi v/ Frode Fremmerlid utfører grave- og entreprenørtjenester for privat- og næringsmarkedet i Møre og Romsdal. Fleksibel, åpen og alltid tilgjengelig.',
    p1_h: 'La fagfolk gjøre jobben',
    p1_p: 'For å sikre at jobben gjøres riktig og unngå overraskelser er det alltid best å la kvalifiserte fagfolk ta seg av det.',
    p2_h: 'Til avtalt tid og pris',
    p2_p: 'Vi holder det vi lover — avtalt tidsfrist, avtalt pris. Du holdes oppdatert underveis, uten skjulte kostnader.',
    p3_h: 'Tilpasset deg',
    p3_p: 'Vi kartlegger behovene dine og utformer en løsning begge parter er fornøyd med — ingen standardløsning, bare riktig løsning.',
    ct_eyebrow: 'Kontakt oss',
    ct_h: 'La oss snakke om ditt prosjekt',
    ct_lead: 'Uforpliktende og hyggelig. Fyll ut skjemaet eller ta kontakt direkte — vi tar gjerne en prat.',
    f_name: 'Ditt navn *',
    f_email: 'E-post *',
    f_phone: 'Telefon',
    f_service: 'Tjeneste',
    f_select_default: 'Velg en tjeneste…',
    f_svc1: 'Graving',
    f_svc2: 'Drenering',
    f_svc3: 'Tomteutgraving',
    f_svc4: 'Massetransport',
    f_svc5: 'Annet',
    f_msg: 'Din forespørsel *',
    f_submit: 'Send forespørsel',
    f_sending: 'Sender…',
    f_thanks: 'Takk! Vi tar kontakt snart.',
    ci_email: 'E-post',
    ci_phone: 'Telefon',
    ci_loc: 'Adresse',
    ci_org: 'Org.nummer',
    footer_privacy: 'Personvern',
    footer_contact: 'Kontakt',
  },
} as const;

export type TranslationKey = keyof typeof translations.en;

type LanguageContextType = {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: TranslationKey) => string;
};

const LanguageContext = createContext<LanguageContextType | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('en');
  const t = (key: TranslationKey) => translations[lang][key];
  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLang must be used inside LanguageProvider');
  return ctx;
}
