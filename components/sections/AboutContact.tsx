'use client';

import Image from 'next/image';

import { useLanguage } from '@/components/layout/LanguageProvider';

import { profile } from '@/data/profile';
import Link from 'next/link';
import { Code2, Mail, MoveRight, Phone, Wrench } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import Magnet from '@/components/reactbits/Magnet';
import { CornerMarks, EvidenceTag, Reveal, SectionHeading, SectionLabel, StatusBadge } from '@/components/ui/Primitives';

const focusAreas = ['Agri-Robotics', 'Autonomous Systems', 'Field Robotics', 'Human-centered Agricultural Technology'];
const collaboration = ['Internships', 'Research', 'Engineering Collaboration', 'Ag-Tech', 'Robotics'];

export default function AboutContact() {
  const { t } = useLanguage();
  const reduce = useReducedMotion();

  const actions = [
    { label: t('Email Me', 'ส่งอีเมล'), icon: Mail, href: `mailto:${profile.email}` },
    { label: profile.phone, icon: Phone, href: `tel:${profile.phone}` },
    { label: 'GitHub', icon: Code2, href: profile.github },
    { label: t('View Resume', 'ดูเรซูเม่'), icon: MoveRight, href: '/resume' }
  ];

  return (
    <>
      <section id="about" className="about-section section-shell" aria-labelledby="about-title">
        <SectionHeading label="ABOUT // SMART" title={<span id="about-title">{t("The engineer behind", "ผมคือคนที่ทำ")}<br /><em>SMART_TECH.</em></span>} />

        <div className="about-grid">
          <Reveal className="about-profile">
            <CornerMarks />
            <div className="about-profile__visual">
              <span className="about-profile__halo" aria-hidden="true" />
              <Image className="about-photo" src="/images/smart-profile.webp?v=2" width={576} height={720} alt={profile.name} unoptimized />
              <div className="about-profile__visual-meta"><strong>{profile.name}</strong></div>
            </div>
            <div className="about-profile__info">
              <span>PROFILE // CURRENT</span>
              <h3>{t(profile.role, 'นักศึกษาวิศวกรรมเกษตรอัจฉริยะ')}</h3>
              <p>KMITL, Thailand</p>
              <div><EvidenceTag>HANDS-ON ENGINEER</EvidenceTag><EvidenceTag>CURIOUS TECHNOLOGIST</EvidenceTag></div>
            </div>
          </Reveal>

          <Reveal className="about-copy" delay={.1}>
            <SectionLabel>LEARNING BEHAVIOR // BUILD-DRIVEN</SectionLabel>
            <blockquote>{t("“I am most comfortable learning through building.”", "“ผมเข้าใจได้ดีที่สุดตอนที่ได้ลงมือทำเอง”")}</blockquote>
            <p>{t("I usually start with the knowledge and experience I already have, push the project until I encounter a real limitation, then study exactly what I need to move forward.", "ถ้ามีไอเดีย ผมจะลองเอาความรู้กับอุปกรณ์ที่มีมาประยุกต์ใช้ก่อน พอติดตรงไหน ผมค่อยไปศึกษาเรื่องนั้นเพิ่มแล้วกลับมาลองอีกที การลองผิดลองถูกแบบนี้ช่วยให้ผมปรับตัวได้ไวเวลาหน้างานไม่เหมือนที่คิด")}</p>
            <p>{t("My current direction is to bring mechanical engineering, electronics, connected systems, software and machine intelligence together around agricultural problems.", "อย่างตอนทำระบบให้น้ำในไร่องุ่น ผมได้เห็นว่าการเขียนโค้ดเป็นแค่ส่วนหนึ่งของงาน เรายังต้องคิดว่าเซนเซอร์วัดได้ตรงแค่ไหน สัญญาณไปถึงไหม แล้วแบตเตอรี่จะอยู่ได้นานแค่ไหน")}</p>
            <div className="about-behavior">
              <span>BUILD</span><i />
              <span>GET STUCK</span><i />
              <span>LEARN</span><i />
              <span>ITERATE</span>
            </div>
          </Reveal>
        </div>

        <div className="direction-grid">
          <Reveal className="direction-card">
            <span>{t("WHERE I'M GOING", "สิ่งที่ผมอยากทำต่อ")}</span>
            <h3>{t("Capability converging toward field-ready intelligent machines.", "ผมอยากเอาทักษะเหล่านี้ไปสร้างเครื่องจักรที่ใช้ได้จริงในไร่")}</h3>
            <div>{focusAreas.map(item => <span key={item}>{item}</span>)}</div>
          </Reveal>
          <Reveal className="direction-card direction-card--collab" delay={.08}>
            <span>{t("WHERE WE COULD WORK TOGETHER", "งานที่ผมสนใจ")}</span>
            <h3>{t("Practical work, research and engineering collaboration.", "ผมอยากฝึกงาน ทำวิจัย และร่วมทำโปรเจกต์กับทีมวิศวกรรม")}</h3>
            <div>{collaboration.map(item => <span key={item}>{item}</span>)}</div>
          </Reveal>
        </div>
      </section>

      <section id="contact" className="contact-section" aria-labelledby="contact-title">
        <div className="contact-grid-bg" aria-hidden="true" />
        <div className="section-shell">
          <div className="contact-status"><span>SYSTEM STATUS</span><strong><i aria-hidden="true" /> OPEN TO OPPORTUNITIES</strong><StatusBadge>AVAILABLE</StatusBadge></div>
          <Reveal className="contact-heading">
            <SectionLabel>CONTACT // START A CONVERSATION</SectionLabel>
            <h2 id="contact-title">{t("Let's Build", "มีโจทย์น่าสนใจ")}<br /><em>{t("Something Useful.", "มาคุยกันครับ")}</em></h2>
            <p>{t("Open to internships, research, engineering collaborations, and conversations around Agri-Robotics, Robotics, Smart Agriculture and intelligent machines.", "ผมเปิดรับโอกาสฝึกงานและร่วมทำวิจัย โดยเฉพาะงานหุ่นยนต์ เครื่องจักรอัจฉริยะ และเทคโนโลยีเกษตร")}</p>
          </Reveal>

          <div className="contact-actions">
            {actions.map((action, index) => {
              const Icon = action.icon;
              return (
                <Magnet key={action.label} padding={38} magnetStrength={8} disabled={Boolean(reduce)} wrapperClassName="contact-magnet">
                    <Link className={`contact-action ${index === 0 ? 'contact-action--primary' : ''}`} href={action.href}>
                      <Icon size={18} strokeWidth={1.6} aria-hidden="true" />
                      <span>{action.label}</span>
                      <MoveRight size={16} aria-hidden="true" />
                    </Link>
                </Magnet>
              );
            })}
          </div>

          <div className="contact-note"><Wrench size={15} aria-hidden="true" /><span>FULL V0.01 // CONTACT COMPOSER + PRINT-READY RESUME AVAILABLE</span></div>
        </div>
      </section>
    </>
  );
}
