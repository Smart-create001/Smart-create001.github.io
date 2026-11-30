'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { useLanguage } from './LanguageProvider';
import LanguageSwitch from './LanguageSwitch';

const navItems = [
  { en: 'WORK', th: 'ผลงาน', href: '/work' },
  { en: 'LAB', th: 'ห้องทดลอง', href: '/lab' },
  { en: 'KNOWLEDGE', th: 'คลังความรู้', href: '/knowledge' },
  { en: 'ABOUT', th: 'เกี่ยวกับผม', href: '/about' }
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { t } = useLanguage();

  const active = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="site-nav-wrap">
      <nav className="site-nav" aria-label={t('Primary navigation', 'เมนูหลัก')}>
        <Link className="brand-mark" href="/" onClick={() => setOpen(false)} aria-label={t('SMART_TECH home', 'หน้าแรก SMART_TECH')}>
          <span>SMART_TECH</span>
          <span className="brand-mark__light" aria-hidden="true" />
          <small>0.01</small>
        </Link>

        <div className="site-nav__center">
          {navItems.map(item => (
            <Link key={item.href} className={active(item.href) ? 'is-active' : ''} href={item.href} aria-current={active(item.href) ? 'page' : undefined}>
              {t(item.en, item.th)}
            </Link>
          ))}
        </div>

        <div className="site-nav__end">
          <div className="site-nav__right">
            <Link className={active('/resume') ? 'is-active' : ''} href="/resume">{t('RESUME', 'ประวัติย่อ')}</Link>
            <Link className={active('/contact') ? 'is-active' : ''} href="/contact">{t('CONTACT', 'ติดต่อ')}</Link>
          </div>
          <LanguageSwitch />
          <button
            className="nav-toggle"
            type="button"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? t('Close navigation', 'ปิดเมนู') : t('Open navigation', 'เปิดเมนู')}
            onClick={() => setOpen(value => !value)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      <div id="mobile-navigation" className={`mobile-nav ${open ? 'is-open' : ''}`} inert={!open}>
        {navItems.map(item => (
          <Link key={item.href} className={active(item.href) ? 'is-active' : ''} href={item.href} onClick={() => setOpen(false)}>
            <span>{t(item.en, item.th)}</span>
            <span>↘</span>
          </Link>
        ))}
        <Link href="/resume" onClick={() => setOpen(false)}><span>{t('RESUME', 'ประวัติย่อ')}</span><span>↘</span></Link>
        <Link href="/contact" onClick={() => setOpen(false)}><span>{t('CONTACT', 'ติดต่อ')}</span><span>↘</span></Link>
      </div>
    </header>
  );
}
