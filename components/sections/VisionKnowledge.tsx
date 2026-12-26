'use client';

import { useLanguage } from '@/components/layout/LanguageProvider';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, BookMarked, Boxes, ExternalLink, FlaskConical, HelpCircle, ScanSearch } from 'lucide-react';
import SpotlightCard from '@/components/reactbits/SpotlightCard';
import { knowledge, researchQuestions, roadmap, trail } from '@/data/content';
import { CornerMarks, EvidenceTag, Reveal, SectionHeading, SectionLabel, StatusBadge } from '@/components/ui/Primitives';

function CapabilityRoadmap() {
  const { t } = useLanguage();
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  return (
    <div className="roadmap-panel">
      <CornerMarks />
      <div className="roadmap-panel__meta"><span>CAPABILITY ROADMAP // INTERACTIVE</span><StatusBadge tone="neutral">VISION / CONCEPT</StatusBadge></div>
      <div className="roadmap-track">
        <motion.div
          className="roadmap-track__line"
          initial={reduce ? false : { scaleX: 0 }}
          whileInView={reduce ? undefined : { scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.3 }}
          aria-hidden="true"
        />
        {roadmap.map((item, index) => (
          <button
            key={item.title}
            type="button"
            className={`roadmap-node ${active === index ? 'is-active' : ''}`}
            aria-pressed={active === index}
            onMouseEnter={() => setActive(index)}
            onFocus={() => setActive(index)}
            onClick={() => setActive(index)}
          >
            <span>0{index + 1}</span>
            <i aria-hidden="true" />
            <strong>{item.title}</strong>
            {index < roadmap.length - 1 ? <ArrowRight size={14} aria-hidden="true" /> : null}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          className="roadmap-inspector"
          initial={reduce ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? undefined : { opacity: 0, y: -6 }}
          transition={{ duration: .25 }}
        >
          <span>ACTIVE CAPABILITY / 0{active + 1}</span>
          <strong>{roadmap[active].title}</strong>
          <p>{t(roadmap[active].note, [
            'ผมอยากเริ่มจากโครงสร้างและระบบควบคุมที่ทดสอบซ้ำได้',
            'เลือกวัดสิ่งที่บอกสภาพของพืช เครื่องจักร และพื้นที่ได้จริง',
            'ส่งข้อมูลระหว่างเซนเซอร์ ระบบควบคุม และคนใช้งาน',
            'ฝึกให้หุ่นยนต์นำทางและตัดสินใจภายในขอบเขตที่กำหนด',
            'ฝึกให้หุ่นยนต์หยิบจับสิ่งของอย่างปลอดภัยในสภาพแวดล้อมที่เปลี่ยนไป',
            'นำทุกส่วนมารวมกัน แล้วปรับให้เข้ากับพื้นที่และวิธีทำงานของเกษตรกร',
          ][active])}</p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function EngineeringTrail() {
  const [active, setActive] = useState(0);
  return (
    <div className="trail-panel">
      <CornerMarks />
      <div className="trail-panel__header"><SectionLabel>ENGINEERING TRAIL // TRACE</SectionLabel><span>MINI KNOWLEDGE GRAPH / PHASE 1</span></div>
      <div className="trail-track" role="list" aria-label="Engineering knowledge trail">
        {trail.map((item, index) => (
          <div className="trail-segment" key={item} role="listitem">
            <button
              type="button"
              className={`${active === index ? 'is-active' : ''} ${index < active ? 'is-upstream' : ''} ${index > active ? 'is-downstream' : ''}`}
              onMouseEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
              onClick={() => setActive(index)}
              aria-pressed={active === index}
            >
              <span>0{index + 1}</span><i aria-hidden="true" /><strong>{item}</strong>
            </button>
            {index < trail.length - 1 ? <span className={`trail-connector ${index < active ? 'is-lit' : ''}`} aria-hidden="true"><ArrowRight size={14} /></span> : null}
          </div>
        ))}
      </div>
      <div className="trail-panel__footer">
        <div><span>SELECTED NODE</span><strong>{trail[active]}</strong><small>{active === 0 ? 'OBSERVED' : active === 1 ? 'QUESTION' : active === 2 ? 'LEARNING NOTE' : active === 3 ? 'EXPERIMENT' : 'NEXT BUILD'}</small></div>
        <Link href="/knowledge">Explore Knowledge Records <ArrowRight size={15} aria-hidden="true" /></Link>
      </div>
    </div>
  );
}

const knowledgeIcons = [ScanSearch, BookMarked, FlaskConical, Boxes];

export default function VisionKnowledge() {
  const { t } = useLanguage();
  return (
    <>
      <section className="vision-section" aria-labelledby="vision-title">
        <div className="vision-section__grid-bg" aria-hidden="true" />
        <div className="section-shell">
          <div className="vision-heading-grid">
            <SectionHeading label="VISION // AGRI-ROBOTICS" title={<span id="vision-title">{t("Building capability", "ก่อนจะสร้างหุ่นยนต์")}<br /><em>{t("before claiming the future.", "ผมต้องฝึกอะไรบ้าง")}</em></span>} />
            <p className="field-question">{t('If a robot could travel between the vines, what should it check on each pass to save the grower a trip?', 'ถ้าหุ่นยนต์วิ่งไปตามแถวองุ่นได้ ผมอยากรู้ว่าแต่ละรอบมันควรตรวจอะไรบ้าง ถึงจะช่วยให้คนดูแลไร่เดินน้อยลงได้จริง')}</p>
          </div>
          <figure className="field-vision">
            <Image src="/images/field/rover-concept.webp" width={1800} height={819} unoptimized
              alt={t('A concept rover with a camera moving between rows of grapevines', 'แนวคิดหุ่นยนต์ติดกล้องเคลื่อนที่ระหว่างแถวองุ่น')} />
            <figcaption>{t('Vineyard scouting rover · AI-generated concept illustration', 'หุ่นยนต์สำรวจไร่องุ่น · ภาพจำลองแนวคิดที่สร้างด้วย AI')}</figcaption>
          </figure>
          <Reveal><CapabilityRoadmap /></Reveal>

          <div className="questions-wrap">
            <SectionLabel>OPEN RESEARCH QUESTIONS // INTELLECTUAL ANCHORS</SectionLabel>
            <div className="question-grid">
              {researchQuestions.map((question, index) => (
                <Reveal key={question} delay={index * .08}>
                  <article><span>0{index + 1}</span><HelpCircle size={19} strokeWidth={1.4} aria-hidden="true" /><h3>{t(question, [
                    'ระบบอัตโนมัติช่วยเบาแรงเกษตรกรได้ตรงไหนบ้าง?',
                    'ถ้าเลือกได้หนึ่งงาน เราควรทำให้งานไหนเป็นอัตโนมัติก่อน?',
                    'หุ่นยนต์ควรปรับตัวอย่างไรเมื่อสภาพในไร่เปลี่ยนไป?',
                  ][index])}</h3><small>OPEN QUESTION / REQUIRES FIELD EVIDENCE</small></article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="knowledge" className="knowledge-section section-shell" aria-labelledby="knowledge-title">
        <SectionHeading
          label="FROM THE LAB // KNOWLEDGE"
          title={<span id="knowledge-title">{t("What I am learning,", "เรื่องที่ผมกำลังเรียน")}<br /><em>{t("testing and questioning.", "ลองทำ และตั้งคำถาม")}</em></span>}
          copy={t('A modern engineering notebook where claims stay connected to their maturity and evidence.', 'ผมจดแยกไว้ว่าอ่านเจออะไร ผมเข้าใจอย่างไร และเรื่องไหนยังต้องทดลองต่อ')}
        />

        <div className="knowledge-grid">
          {knowledge.map((item, index) => {
            const Icon = knowledgeIcons[index];
            return (
              <Reveal key={item.title} delay={(index % 2) * .08}>
                <SpotlightCard className={`knowledge-card knowledge-card--${index + 1}`} spotlightColor="rgba(0, 255, 102, 0.08)">
                  <article>
                    <div className="knowledge-card__top"><span>0{index + 1} / {item.type}</span><Icon size={18} strokeWidth={1.5} aria-hidden="true" /></div>
                    <h3>{t(item.title, [
                      'ผมอยากเข้าใจวิธีทำงานของเกษตรกรก่อนออกแบบระบบอัตโนมัติ',
                      'สิ่งที่ผมเข้าใจเกี่ยวกับการนำทางอัตโนมัติในตอนนี้',
                      'ทดลองควบคุมมอเตอร์ #04',
                      'หุ่นยนต์เก็บเกี่ยวแบบไหนน่าจะใช้กับไร่ในไทยได้บ้าง?',
                    ][index])}</h3>
                    <div className="knowledge-card__status"><span>STATUS // {item.status}</span><span>EVIDENCE // {item.evidence}</span></div>
                    {item.source ? (
                      <div className="knowledge-interpretation">
                        <div><span>SOURCE SAYS</span><p>{t(item.source, 'หุ่นยนต์เก็บเกี่ยวต้องรับรู้สภาพแวดล้อม วางแผน และปรับแรงสัมผัสให้เหมาะสม')}</p></div>
                        <div><span>MY INTERPRETATION</span><p>{t(item.interpretation, 'ผมอยากรู้ว่าเวลาเอาไปใช้ในไร่ของไทย ขั้นตอนการเก็บเกี่ยวของหุ่นยนต์จะเข้ากับวิธีทำงานของคนในไร่แค่ไหน')}</p></div>
                      </div>
                    ) : (
                      <div className="knowledge-card__signal"><i aria-hidden="true" /><span>{index === 0 ? 'FIELD OBSERVATION' : index === 1 ? 'CONCEPT MAPPING' : 'TEST LOG / SINGLE RUN'}</span></div>
                    )}
                    <div className="knowledge-card__footer"><EvidenceTag>{item.evidence}</EvidenceTag><Link href={`/knowledge/${item.slug}`}>OPEN NOTE <ExternalLink size={13} aria-hidden="true" /></Link></div>
                  </article>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="engineering-trail-wrap"><EngineeringTrail /></Reveal>
      </section>
    </>
  );
}
