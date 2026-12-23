'use client';

import { ArrowDownRight, MoveRight } from 'lucide-react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import DecryptedText from '@/components/reactbits/DecryptedText';
import Magnet from '@/components/reactbits/Magnet';
import EngineeringCanvas from './EngineeringCanvas';
import { SectionLabel } from '@/components/ui/Primitives';
import { profile } from '@/data/profile';
import { useLanguage } from '@/components/layout/LanguageProvider';

export default function Hero() {
  const reduce = useReducedMotion();
  const { language, t } = useLanguage();
  return (
    <section id="hero" className="hero section-shell" aria-labelledby="hero-title">
      <div className="hero-grid">
        <motion.div
          className="hero-copy"
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduce ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <SectionLabel>{t('SMART_TECH // PERSONAL ENGINEERING LAB', 'SMART_TECH // ห้องทดลองวิศวกรรมส่วนตัว')}</SectionLabel>
          <p className="hero-identity">{profile.name}</p>
          <h1 id="hero-title">
            <span>{t('Building toward', 'ผมอยากสร้าง')}</span>
            <span className="hero-accent">
              {language === 'th' ? 'หุ่นยนต์เกษตร' : (
                <DecryptedText
                  text="AGRI-ROBOTICS."
                  speed={34}
                  maxIterations={16}
                  sequential
                  revealDirection="start"
                  animateOn="view"
                  className="hero-accent__revealed"
                  encryptedClassName="hero-accent__encrypted"
                  parentClassName="hero-accent__parent"
                />
              )}
            </span>
          </h1>

          <p className="hero-disciplines">{t('Mechatronics', 'เมคคาทรอนิกส์')} <i /> {t('Industrial IoT', 'IoT อุตสาหกรรม')} <i /> {t('AI & Computer Vision', 'AI และคอมพิวเตอร์วิทัศน์')}</p>
          <p className="hero-tagline">{t('Building Intelligent Machines for Agriculture.', 'ผมอยากให้เครื่องจักรช่วยเบาแรงคนทำเกษตรได้จริง')}</p>
          <p className="hero-description">{t(profile.introductionEn, profile.introductionTh)}</p>

          <div className="hero-actions">
            <Magnet padding={55} magnetStrength={6} disabled={Boolean(reduce)}>
              <Link className="button button--primary" href="/work">
                <span>{t('Explore My Work', 'ดูผลงานของผม')}</span><MoveRight size={18} aria-hidden="true" />
              </Link>
            </Magnet>
            <Link className="button button--ghost" href="/lab">
              <span>{t('Enter the Lab', 'เข้าห้องทดลอง')}</span><ArrowDownRight size={17} aria-hidden="true" />
            </Link>
          </div>

          <div className="hero-status" aria-label={t('Lab status active', 'สถานะห้องทดลอง')}>
            <span className="live-dot" aria-hidden="true" />
            <strong>{t('LAB ACTIVE', 'กำลังดำเนินงาน')}</strong>
            <i aria-hidden="true" />
            <span>{t('Building', 'ลงมือทำ')}</span><span>{t('Learning', 'เรียนรู้')}</span><span>{t('Exploring', 'สำรวจ')}</span>
          </div>
        </motion.div>

        <motion.div
          className="hero-canvas-wrap"
          lang="en"
          initial={reduce ? false : { opacity: 0, scale: 0.985 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: reduce ? 0 : 0.9, delay: 0.12 }}
        >
          <EngineeringCanvas />
        </motion.div>
      </div>
      <div className="hero-scroll-cue" aria-hidden="true">
        <span>{t('SCROLL / ENGINEERING EVIDENCE', 'เลื่อนลงเพื่อดูผลงาน')}</span><i />
      </div>
    </section>
  );
}
