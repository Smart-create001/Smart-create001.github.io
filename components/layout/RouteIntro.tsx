'use client';

import Link from 'next/link';
import { ArrowLeft, MoveDownRight } from 'lucide-react';
import DecryptedText from '@/components/reactbits/DecryptedText';
import { useLanguage } from './LanguageProvider';

export default function RouteIntro({
  eyebrow,
  title,
  accent,
  copy,
  meta,
  backHref,
  backLabel,
  thai
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  copy: string;
  meta: string[];
  backHref?: string;
  backLabel?: string;
  thai?: { eyebrow: string; title: string; accent: string; copy: string; meta: string[] };
}) {
  const { language } = useLanguage();
  const isThai = language === 'th' && Boolean(thai);
  const intro = isThai && thai ? thai : { eyebrow, title, accent, copy, meta };

  return (
    <header className="route-intro section-shell" lang={isThai ? 'th' : 'en'}>
      <div className="route-intro__grid" aria-hidden="true" />
      <div className="route-intro__topline">
        {backHref ? (
          <Link href={backHref}><ArrowLeft size={14} /> {backLabel ?? 'BACK'}</Link>
        ) : (
          <span>SMART_TECH // FULL VERSION 0.01</span>
        )}
        <span>{isThai ? 'บันทึกงานวิศวกรรม / 2026' : 'ENGINEERING RECORD / 2026'}</span>
      </div>
      <div className="route-intro__content">
        <div>
          <p className="route-intro__eyebrow"><i />{intro.eyebrow}</p>
          <h1>
            <span>{intro.title}</span>
            {intro.accent ? <em>{isThai ? intro.accent : <DecryptedText text={intro.accent} animateOn="view" sequential speed={28} maxIterations={12} />}</em> : null}
          </h1>
        </div>
        <div className="route-intro__aside">
          <p>{intro.copy}</p>
          <div>{intro.meta.map(item => <span key={item}>{item}</span>)}</div>
        </div>
      </div>
      <div className="route-intro__cue"><span>{isThai ? 'เลื่อนลงเพื่อดูผลงาน' : 'EXPLORE THE RECORD'}</span><MoveDownRight size={16} /></div>
    </header>
  );
}
