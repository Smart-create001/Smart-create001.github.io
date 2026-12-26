'use client';

import { useLanguage } from '@/components/layout/LanguageProvider';

import Image from 'next/image';
import Link from 'next/link';
import { CircuitBoard, Cog, Cpu } from 'lucide-react';
import SpotlightCard from '@/components/reactbits/SpotlightCard';
import { capabilities } from '@/data/content';
import { EvidenceTag, Reveal, SectionHeading, SectionLabel } from '@/components/ui/Primitives';

export default function OriginCapabilities() {
  const { t } = useLanguage();
  return (
    <>
      <section className="origin-section section-shell" aria-labelledby="origin-title">
        <div className="origin-grid">
          <div>
            <SectionHeading label="ORIGIN // WHY AGRICULTURE" title={<span id="origin-title">{t("Agriculture came", "ก่อนเรียนวิศวะ")}<br />{t("before engineering.", "ผมคุ้นกับท้องนา")}</span>} />
            <Reveal className="origin-copy" delay={.08}>
              <p>{t("I spent part of my childhood in rural Thailand around farming, rice fields, animals, and everyday agricultural life.", "ตอนเด็ก ๆ ผมใช้ชีวิตช่วงหนึ่งในชนบท ได้เห็นทั้งท้องนา สัตว์เลี้ยง และงานที่คนทำเกษตรต้องทำทุกวัน")}</p>
              <p>{t("Years later, after entering Smart Agricultural Engineering, I began seeing the same environment through an engineering perspective.", "พอมาเรียนวิศวกรรมเกษตรอัจฉริยะ ผมเริ่มมองงานที่เคยเห็นจนชินด้วยสายตาที่ต่างออกไป")}</p>
              <p>{t("Agriculture faces difficult problems: physical workload, an aging workforce, labor shortages, and technologies that can be difficult to adopt.", "งานหลายอย่างยังต้องออกแรงมาก ขณะที่คนทำงานอายุมากขึ้นและหาแรงงานยากขึ้น เครื่องมือใหม่ ๆ ก็อาจใช้ยากสำหรับคนที่ต้องใช้มันทุกวัน")}</p>
              <p>{t("That eventually led me toward a question:", "ผมเลยสงสัยว่า")}</p>
              <strong>{t("How can robotics reduce agricultural workload without forcing farmers to become technologists first?", "เราจะทำให้หุ่นยนต์ช่วยเบาแรงได้ยังไง โดยที่คนใช้ไม่ต้องเก่งเรื่องเทคโนโลยีก่อน?")}</strong>
            </Reveal>
          </div>
          <Reveal className="origin-visual" delay={.12}>
            <figure className="field-pair">
              <Image src="/images/field/field-configuration.webp" width={840} height={1120} unoptimized
                alt={t('Configuring the irrigation system on a laptop at the vineyard', 'ตั้งค่าระบบให้น้ำผ่านแล็ปท็อปที่ไร่องุ่น')} />
              <Image src="/images/field/vineyard-installation.webp" width={840} height={1120} unoptimized
                alt={t('Field node mounted beside the vineyard drip line', 'โหนดภาคสนามข้างแนวน้ำหยดที่ไร่องุ่น')} />
              <figcaption>
                <strong>Monsoon Valley Vineyard</strong>
                <p>{t('In my second year, our team took the LoRa system out to the vineyard to test the link between the vines and the office.', 'ตอนปี 2 ผมกับทีมเอาชุด LoRa ไปลองส่งข้อมูลจากแถวองุ่นกลับไปที่สำนักงานของไร่')}</p>
                <Link href="/work/smart-irrigation">{t('See how we tested it', 'ดูวิธีที่เราทดสอบ')} ↗</Link>
              </figcaption>
            </figure>
          </Reveal>
        </div>

        <Reveal className="philosophy-statement">
          <span>CORE PHILOSOPHY // HUMAN-CENTERED ENGINEERING</span>
          <blockquote>{t("Technology must adapt to farmers,", "ผมอยากให้เครื่องมือ")}<br /><em>{t("not farmers to technology.", "เข้ากับวิธีทำงานของเกษตรกร")}</em></blockquote>
          <small>DESIGN INPUT / FARMER WORKFLOW&nbsp;&nbsp;&nbsp;→&nbsp;&nbsp;&nbsp;SYSTEM OUTPUT / USEFUL TECHNOLOGY</small>
        </Reveal>
      </section>

      <section className="capabilities-section section-shell" aria-labelledby="capabilities-title">
        <SectionHeading
          label="ENGINEERING STACK // CAPABILITIES"
          title={<span id="capabilities-title">{t("Building across", "ทักษะที่ผมฝึก")}<br /><em>{t("the system.", "จากการทำโปรเจกต์")}</em></span>}
          copy={t('Capabilities are shown as evidence-linked working domains — never as unsupported percentages or expert badges.', 'ผมฝึกทั้งงานช่าง งานอิเล็กทรอนิกส์ และการเขียนโปรแกรม ลองดูได้ครับว่าผมใช้แต่ละทักษะกับงานไหนบ้าง')}
        />

        <div className="capability-grid">
          {capabilities.map((capability, index) => (
            <Reveal key={capability.number} delay={index * .08}>
              <SpotlightCard className={`capability-card capability-card--${index + 1}`} spotlightColor="rgba(0, 255, 102, 0.1)">
                <article>
                  <div className="capability-card__top">
                    <span>{`${capability.number} // DOMAIN`}</span>
                    {index === 0 ? <Cog size={19} aria-hidden="true" /> : index === 1 ? <CircuitBoard size={19} aria-hidden="true" /> : <Cpu size={19} aria-hidden="true" />}
                  </div>
                  <h3>{capability.title}</h3>
                  <p>{t(capability.statement, [
                    'ผมฝึกขึ้นรูปชิ้นส่วน ประกอบโครง และทำให้หุ่นยนต์เคลื่อนที่ได้',
                    'ผมเชื่อมเซนเซอร์เข้ากับบอร์ด แล้วส่งข้อมูลไปยังระบบควบคุม',
                    'ผมลองเขียนโปรแกรมให้คอมพิวเตอร์มองหาวัตถุในภาพ',
                  ][index])}</p>
                  <ul>{capability.items.map(item => <li key={item}>{item}</li>)}</ul>
                  <div className="capability-evidence">
                    <SectionLabel>EVIDENCE-BASED SKILLS</SectionLabel>
                    {capability.evidence.map(item => (
                      <div key={item.name}>
                        <strong>{item.name}</strong>
                        <span>{item.detail}</span>
                      </div>
                    ))}
                  </div>
                  <div className="capability-card__footer"><EvidenceTag>USED IN BUILD</EvidenceTag><span>TRACE TO PROJECTS ↑</span></div>
                </article>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
