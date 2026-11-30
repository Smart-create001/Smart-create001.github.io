'use client';

import Link from 'next/link';
import { useLanguage } from './LanguageProvider';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="site-footer">
      <div>
        <strong>SMART_TECH</strong>
        <span>{t('PERSONAL ENGINEERING LAB', 'ห้องทดลองวิศวกรรมส่วนตัว')}</span>
      </div>
      <p>{t('BUILD → LEARN → ITERATE → AGRI-ROBOTICS', 'ลงมือทำ → เรียนรู้ → ปรับปรุง → หุ่นยนต์เกษตร')}</p>
      <div className="site-footer__right">
        <nav aria-label={t('Footer navigation', 'เมนูท้ายหน้า')}>
          <Link href="/work">{t('WORK', 'ผลงาน')}</Link>
          <Link href="/lab">{t('LAB', 'ห้องทดลอง')}</Link>
          <Link href="/knowledge">{t('KNOWLEDGE', 'คลังความรู้')}</Link>
          <Link href="/contact">{t('CONTACT', 'ติดต่อ')}</Link>
        </nav>
        <span>SMART_TECH // 2026 // V0.01</span>
      </div>
    </footer>
  );
}
