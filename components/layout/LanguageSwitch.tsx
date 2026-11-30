'use client';

import { useReducedMotion } from 'motion/react';
import Magnet from '@/components/reactbits/Magnet';
import { useLanguage } from './LanguageProvider';

export default function LanguageSwitch() {
  const reduceMotion = useReducedMotion();
  const { language, setLanguage, t } = useLanguage();

  return (
    <Magnet padding={4} magnetStrength={22} disabled={Boolean(reduceMotion)}>
      <div className="language-switch" role="group" aria-label={t('Website language', 'ภาษาของเว็บไซต์')}>
        <button type="button" lang="th" aria-label="ภาษาไทย" aria-pressed={language === 'th'} onClick={() => setLanguage('th')}>
          ไทย
        </button>
        <button type="button" lang="en" aria-label="English" aria-pressed={language === 'en'} onClick={() => setLanguage('en')}>
          EN
        </button>
      </div>
    </Magnet>
  );
}
