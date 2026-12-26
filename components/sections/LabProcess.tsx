'use client';

import { useLanguage } from '@/components/layout/LanguageProvider';

import { motion, useReducedMotion } from 'motion/react';
import { Activity, ArrowDown, ArrowRight, BookOpen, CircleAlert, Microscope, Wrench } from 'lucide-react';
import SpotlightCard from '@/components/reactbits/SpotlightCard';
import { activities, labStatus, processSteps } from '@/data/content';
import { CornerMarks, Reveal, SectionHeading, SectionLabel, StatusBadge } from '@/components/ui/Primitives';

const statusIcons = [Wrench, BookOpen, Microscope];

function LabStatusCards() {
  const { t } = useLanguage();
  return (
    <div className="lab-status-grid">
      {labStatus.map((item, index) => {
        const Icon = statusIcons[index];
        return (
          <Reveal key={item.kind} delay={index * .08}>
            <SpotlightCard className="lab-status-card" spotlightColor="rgba(0, 255, 102, 0.1)">
              <article>
                <div className="lab-status-card__top"><Icon size={19} strokeWidth={1.6} aria-hidden="true" /><span>0{index + 1}</span></div>
                <span className="lab-status-card__kind">{item.kind}</span>
                <h3>{t(item.title, ['ต้นแบบหุ่นยนต์เคลื่อนที่อัตโนมัติ', 'ROS2 และการนำทางอัตโนมัติ', 'แขนกลและหุ่นยนต์เก็บเกี่ยวผลผลิต'][index])}</h3>
                <div className="lab-status-card__state"><i aria-hidden="true" /><StatusBadge>{item.status} ●</StatusBadge></div>
              </article>
            </SpotlightCard>
          </Reveal>
        );
      })}
    </div>
  );
}

function ProcessTrace() {
  const reduce = useReducedMotion();
  return (
    <div className="process-trace" aria-label="Build-driven learning process">
      <CornerMarks />
      <motion.div
        className="process-trace__line"
        initial={reduce ? false : { scaleX: 0 }}
        whileInView={reduce ? undefined : { scaleX: 1 }}
        viewport={{ once: true, margin: '-20% 0px' }}
        transition={{ duration: 1.2, ease: [0.22,1,.36,1] }}
        aria-hidden="true"
      />
      {processSteps.map((step, index) => (
        <motion.div
          key={step}
          className={`process-node ${step === 'GET STUCK' ? 'process-node--friction' : ''} ${step === 'ITERATE' ? 'process-node--active' : ''}`}
          initial={reduce ? false : { opacity: .25, y: 12 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-15% 0px -15%' }}
          transition={{ duration: .35, delay: index * .1 }}
        >
          <span>0{index + 1}</span>
          <i aria-hidden="true" />
          <strong>{step}</strong>
          {index < processSteps.length - 1 ? <ArrowRight className="process-node__arrow" size={15} aria-hidden="true" /> : null}
        </motion.div>
      ))}
    </div>
  );
}

export default function LabProcess() {
  const { t } = useLanguage();
  return (
    <>
      <section id="lab" className="lab-section section-shell" aria-labelledby="lab-title">
        <div className="lab-section__heading-row">
          <SectionHeading label="LAB STATUS // LIVE" title={<span id="lab-title">{t("Currently at", "ช่วงนี้ผมทำอะไรที่")}<br /><em>SMART_TECH.</em></span>} />
          <Reveal className="lab-readout">
            <span>SYSTEM STATUS</span>
            <strong><i aria-hidden="true" /> ACTIVE / ITERATING</strong>
            <small>LAST UPDATE // 2026.08</small>
          </Reveal>
        </div>

        <LabStatusCards />

        <Reveal className="activity-feed">
          <div className="activity-feed__heading"><SectionLabel>ACTIVITY FEED // RECENT SIGNALS</SectionLabel><Activity size={17} aria-hidden="true" /></div>
          <div className="activity-list">
            {activities.map((item, index) => (
              <article key={item.kind}>
                <span className="activity-list__index">0{index + 1}</span>
                <span className="activity-list__kind">{item.kind}</span>
                <h3>{t(item.title, ['ทดลองควบคุมมอเตอร์', 'ทำความเข้าใจระบบนำทางอัตโนมัติ', 'งานไหนในไร่ที่คุ้มจะใช้ระบบอัตโนมัติ?'][index])}</h3>
                <span className={item.when === 'OPEN QUESTION' ? 'is-open' : ''}>{item.when}</span>
              </article>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="process-section section-shell" aria-labelledby="process-title">
        <div className="process-heading-grid">
          <SectionHeading label="ENGINEERING PROCESS" title={<span id="process-title">{t("Build first.", "ผมเริ่มจากลองทำ")}<br /><em>{t("Learn when the problem appears.", "ติดตรงไหนก็เรียนเพิ่ม")}</em></span>} />
          <Reveal className="process-note">
            <span>BEHAVIOR TRACE // NOT A CORPORATE FRAMEWORK</span>
            <p>BUILD → GET STUCK → LEARN → FIX → ITERATE</p>
          </Reveal>
        </div>

        <Reveal><ProcessTrace /></Reveal>

        <Reveal className="failure-card">
          <CornerMarks />
          <div className="failure-card__aside">
            <CircleAlert size={22} strokeWidth={1.5} aria-hidden="true" />
            <span>FAILURE EVIDENCE</span>
            <strong>FAILED TEST #03</strong>
            <small>LEARNING SIGNAL / NOT A FINAL OUTCOME</small>
          </div>
          <div className="failure-card__main">
            <div className="failure-card__title"><span>MOTOR CONTROL // THERMAL</span><StatusBadge tone="warning">OBSERVED</StatusBadge></div>
            <h3>{t("Motor Driver Overheating", "ไดรเวอร์มอเตอร์ร้อนเกินไป")}</h3>
            <div className="failure-grid">
              <div><span>OBSERVED</span><p>{t("Motor temperature increased beyond expected operating behavior.", "ผมสังเกตว่ามอเตอร์ร้อนกว่าที่คาด")}</p></div>
              <div><span>QUESTION</span><p>{t("Why is current draw higher than expected?", "ทำไมมอเตอร์ถึงกินกระแสมากกว่าที่คิด?")}</p></div>
              <div><span>LEARN</span><p>{t("Motor loading and thermal handling required additional investigation.", "ผมต้องศึกษาเรื่องโหลดของมอเตอร์และการระบายความร้อนเพิ่ม")}</p></div>
              <div><span>FIX</span><p>{t("Driver, cooling and system adjustment.", "ปรับไดรเวอร์ การระบายความร้อน และการตั้งค่าระบบ")}</p></div>
            </div>
            <div className="failure-card__next"><span>NEXT</span><strong>REVIEW TEST RESULTS</strong><ArrowDown size={15} aria-hidden="true" /></div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
