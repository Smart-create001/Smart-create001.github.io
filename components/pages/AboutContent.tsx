'use client';

import Image from 'next/image';

import { useLanguage } from '@/components/layout/LanguageProvider';

import Link from 'next/link';
import { ArrowUpRight, Cpu, Leaf, MoveRight, Wrench } from 'lucide-react';
import RouteIntro from '@/components/layout/RouteIntro';
import OriginCapabilities from '@/components/sections/OriginCapabilities';
import { EvidenceTag } from '@/components/ui/Primitives';
import { profile } from '@/data/profile';

const direction = ['Agri-Robotics', 'Autonomous Systems', 'Field Robotics', 'Human-centered Agricultural Technology'];

export default function AboutContent() {
  const { language, t } = useLanguage();
  return (
    <main id="main-content" lang={language} className="route-page about-route">
      <RouteIntro
        thai={{
          eyebrow: 'เกี่ยวกับผม',
          title: 'ผมชื่อสมาร์ท',
          accent: 'SMART_TECH',
          copy: 'ผมเรียนวิศวกรรมเกษตรอัจฉริยะที่ KMITL ผมชอบเริ่มจากปัญหาที่เจอในไร่ แล้วลองสร้างเครื่องมือมาช่วยคนทำงาน',
          meta: ['KMITL / ประเทศไทย', 'เรียนรู้จากการลงมือทำ', 'หุ่นยนต์เกษตร']
        }}
        eyebrow="ABOUT // SMART"
        title="The engineer behind"
        accent="SMART_TECH."
        copy="Still a student. Already building, testing and connecting multiple disciplines around useful agricultural machines."
        meta={['KMITL / THAILAND', 'HANDS-ON ENGINEER', 'CURIOUS TECHNOLOGIST']}
      />

      <section className="about-route-profile section-shell">
        <div className="about-route-profile__visual">
          <span className="about-profile__halo" aria-hidden="true" />
          <Image className="about-photo" src="/images/smart-profile.webp?v=2" width={576} height={720} alt={profile.name} unoptimized />
          <div><strong>{profile.name}</strong></div>
        </div>
        <div className="about-route-profile__copy">
          <span>PROFILE // CURRENT</span>
          <h2>{t(profile.role, 'นักศึกษาวิศวกรรมเกษตรอัจฉริยะ')}</h2>
          <p>{profile.institution}</p>
          <blockquote>{t("“I am most comfortable learning through building.”", "“ผมเข้าใจได้ดีที่สุดตอนที่ได้ลงมือทำเอง”")}</blockquote>
          <p>{t("I usually start with the knowledge and experience I already have, push the project until I encounter a real limitation, then study exactly what I need to move forward.", "ถ้ามีไอเดีย ผมจะลองเอาความรู้กับอุปกรณ์ที่มีมาประยุกต์ใช้ก่อน พอติดตรงไหน ผมค่อยไปศึกษาเรื่องนั้นเพิ่มแล้วกลับมาลองอีกที การลองผิดลองถูกแบบนี้ช่วยให้ผมปรับตัวได้ไวเวลาหน้างานไม่เหมือนที่คิด")}</p>
          <p>{t("My current direction is to bring mechanical engineering, electronics, connected systems, software and machine intelligence together around agricultural problems.", "อย่างตอนทำระบบให้น้ำในไร่องุ่น ผมได้เห็นว่าการเขียนโค้ดเป็นแค่ส่วนหนึ่งของงาน เรายังต้องคิดว่าเซนเซอร์วัดได้ตรงแค่ไหน สัญญาณไปถึงไหม แล้วแบตเตอรี่จะอยู่ได้นานแค่ไหน")}</p>
          <div><EvidenceTag>HANDS-ON ENGINEER</EvidenceTag><EvidenceTag>CURIOUS TECHNOLOGIST</EvidenceTag></div>
        </div>
      </section>

      <OriginCapabilities />

      <section className="about-direction section-shell">
        <div className="about-direction__intro">
          <span>{t("WHERE I'M GOING", "สิ่งที่ผมอยากทำต่อ")}</span>
          <h2>{t("Capability first.", "ผมอยากสร้าง")}<br /><em>{t("Direction always visible.", "หุ่นยนต์ที่ใช้ได้ในไร่")}</em></h2>
          <p>{t("The goal is not to claim expertise early. It is to keep combining reliable machines, sensing, connected control and machine intelligence around real agricultural constraints.", "ผมอยากเริ่มจากดูว่าเกษตรกรทำงานกันอย่างไร งานไหนหนักหรือต้องทำซ้ำบ่อย ๆ แล้วค่อยคิดว่าจะใช้กลไก เซนเซอร์ และระบบควบคุมช่วยตรงไหนได้บ้าง")}</p>
        </div>
        <div className="about-direction__map">
          <div><Wrench size={18} /><span>BUILD</span><strong>{t("Reliable physical systems", "ประกอบเครื่องให้ทำงานได้สม่ำเสมอ")}</strong></div>
          <i><MoveRight size={15} /></i>
          <div><Cpu size={18} /><span>CONNECT</span><strong>{t("Perception, control and autonomy", "เชื่อมเซนเซอร์กับระบบควบคุม")}</strong></div>
          <i><MoveRight size={15} /></i>
          <div><Leaf size={18} /><span>ADAPT</span><strong>{t("Technology to farmer workflow", "ปรับเครื่องให้เข้ากับวิธีทำงานในไร่")}</strong></div>
        </div>
        <div className="about-direction__focus">{direction.map(item => <span key={item}>{item}</span>)}</div>
        <div className="about-direction__actions"><Link href="/work">{t("SEE THE EVIDENCE ", "ดูผลงานของผม")}<ArrowUpRight size={15} /></Link><Link href="/contact">{t("START A CONVERSATION ", "คุยกับผม")}<ArrowUpRight size={15} /></Link></div>
      </section>
    </main>
  );
}
