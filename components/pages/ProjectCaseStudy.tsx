'use client';

import CombatStory from './CombatStory';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, CheckCircle2, CircleDotDashed, GitBranch, MoveRight } from 'lucide-react';
import ProjectVisual from '@/components/projects/ProjectVisual';
import { EvidenceTag, StatusBadge } from '@/components/ui/Primitives';
import type { Project } from '@/data/content';
import { statusTh, translateProject } from '@/data/projects-th';
import { useLanguage } from '@/components/layout/LanguageProvider';

const strengthTh = {
  OBSERVED: 'ข้อสังเกต',
  TESTED: 'ทดสอบแล้ว',
  'USED IN BUILD': 'ใช้ในต้นแบบ',
};

export default function ProjectCaseStudy({ source, related }: { source: Project; related: Project[] }) {
  const { language } = useLanguage();
  const thai = language === 'th' && source.id !== 'book-detector';
  const project = thai ? translateProject(source) : source;
  const t = (en: string, th: string) => thai ? th : en;

  if (project.id === 'rescue-robotics') return <CombatStory project={project} />;

  return (
    <main id="main-content" className="case-page" lang={thai ? 'th' : 'en'}>
      <header className="case-hero section-shell">
        <div className="case-hero__nav">
          <Link href="/work"><ArrowLeft size={14} /> {t('ALL PROJECTS', 'ผลงานทั้งหมด')}</Link>
          <span>{t('CASE STUDY', 'กรณีศึกษา')}{' // '}{project.number} / 03</span>
        </div>
        <div className="case-hero__grid">
          <div className="case-hero__copy">
            <div className="case-hero__badges"><StatusBadge>{thai ? statusTh[project.status] : project.status}</StatusBadge><EvidenceTag>{project.visualLabel}</EvidenceTag></div>
            <p>{project.category}</p>
            <h1>{project.title}</h1>
            <strong>{project.summary}</strong>
          </div>
          <dl className="case-hero__facts">
            <div><dt>{t('ROLE', 'หน้าที่ของผม')}</dt><dd>{project.role}</dd></div>
            <div><dt>{t('EVIDENCE', 'หลักฐาน')}</dt><dd>{project.evidence}</dd></div>
            <div><dt>{t('CLAIM LIMIT', 'ขอบเขตการสรุปผล')}</dt><dd>{t('No metrics are shown without verified measurement.', 'แสดงเฉพาะตัวเลขที่มีผลการวัดรองรับ')}</dd></div>
          </dl>
        </div>
      </header>

      <section className="case-visual section-shell">
        <ProjectVisual project={project} />
        {project.gallery ? (
          <div className="case-gallery" aria-label={t('Project photo evidence', 'ภาพประกอบโครงการ')}>
            {project.gallery.map(photo => (
              <figure key={photo.src} className={photo.src.includes('netpie-dashboard') ? 'case-gallery__dashboard' : undefined}>
                <img src={photo.src} alt={photo.alt} loading="lazy" />
                <figcaption>{photo.caption}</figcaption>
              </figure>
            ))}
          </div>
        ) : null}
      </section>

      <section className="case-narrative section-shell">
        <aside className="case-index">
          <span>{t('CASE INDEX', 'สารบัญ')}</span>
          <a href="#objective">{t('01 / OBJECTIVE', '01 / เป้าหมาย')}</a>
          <a href="#system">{t('02 / SYSTEM', '02 / ระบบ')}</a>
          <a href="#decisions">{t('03 / DECISIONS', '03 / การออกแบบ')}</a>
          <a href="#evidence">{t('04 / EVIDENCE', '04 / ผลทดสอบ')}</a>
          <a href="#learning">{t('05 / LEARNING', '05 / บทเรียน')}</a>
        </aside>
        <div className="case-content">
          <article id="objective" className="case-block case-block--lead">
            <span>{t('01 // ENGINEERING OBJECTIVE', '01 // เป้าหมายโครงการ')}</span>
            <h2>{t('Build the capability.', 'ระบบนี้ทำอะไรได้')}<br /><em>{t('Keep the claim honest.', 'และแก้ปัญหาอะไร')}</em></h2>
            <p>{project.objective}</p>
            <div className="case-problem"><span>{t('PROBLEM FRAME', 'ปัญหาที่พบ')}</span><strong>{project.problem}</strong></div>
          </article>

          <article id="system" className="case-block">
            <span>{t('02 // SYSTEM ARCHITECTURE', '02 // โครงสร้างระบบ')}</span>
            <h2>{t('How the build fits together.', 'แต่ละส่วนทำงานร่วมกันอย่างไร')}</h2>
            <div className="system-chain">
              {project.system.map((item, index) => (
                <div key={item.label}>
                  <small>0{index + 1}</small><i /><strong>{item.label}</strong><p>{item.detail}</p>
                  {index < project.system.length - 1 ? <MoveRight size={17} /> : null}
                </div>
              ))}
            </div>
            <div className="case-contribution">
              <span>{t('MY CONTRIBUTION', 'สิ่งที่ผมรับผิดชอบ')}</span>
              <div>{project.contribution.map(item => <EvidenceTag key={item}>{item}</EvidenceTag>)}</div>
            </div>
          </article>

          <article id="decisions" className="case-block">
            <span>{t('03 // ENGINEERING DECISIONS', '03 // การตัดสินใจออกแบบ')}</span>
            <h2>{t('Decisions with a reason.', 'เหตุผลเบื้องหลังการออกแบบ')}</h2>
            <div className="decision-grid">
              {project.decisions.map((item, index) => (
                <div key={item.title}><small>{t('DECISION', 'การออกแบบ')} 0{index + 1}</small><GitBranch size={18} /><h3>{item.title}</h3><p>{item.detail}</p></div>
              ))}
            </div>
          </article>

          <article id="evidence" className="case-block">
            <span>{t('04 // CLAIM / EVIDENCE MATRIX', '04 // ผลทดสอบและหลักฐาน')}</span>
            <h2>{t('What the evidence supports.', 'เราทดสอบแล้วเจออะไรบ้าง')}</h2>
            <div className="evidence-table" role="table" aria-label={t('Project claim and evidence matrix', 'ตารางผลทดสอบและหลักฐาน')}>
              <div role="row" className="evidence-table__head"><span role="columnheader">{t('CLAIM', 'สิ่งที่ตรวจสอบ')}</span><span role="columnheader">{t('CURRENT SUPPORT', 'หลักฐานที่มี')}</span><span role="columnheader">{t('STRENGTH', 'ประเภทหลักฐาน')}</span></div>
              {project.evidenceItems.map(item => (
                <div role="row" key={item.claim}><strong role="cell">{item.claim}</strong><p role="cell">{item.support}</p><span role="cell"><CircleDotDashed size={13} />{thai ? strengthTh[item.strength] : item.strength}</span></div>
              ))}
            </div>
            <p className="evidence-note"><CheckCircle2 size={16} /> {!thai && 'Result recorded: '}{project.result}</p>
          </article>

          <article id="learning" className="case-block">
            <span>{t('05 // LEARNING & NEXT ITERATION', '05 // บทเรียนและการพัฒนาต่อ')}</span>
            <h2>{t('The build continues.', 'สิ่งที่ได้เรียนรู้และขั้นตอนต่อไป')}</h2>
            <div className="learning-grid">
              <div><span>{t('WHAT THIS BUILD TAUGHT ME', 'สิ่งที่ผมได้เรียนรู้')}</span><ul>{project.lessons.map(item => <li key={item}>{item}</li>)}</ul></div>
              <div><span>{t('NEXT EVIDENCE TO CREATE', 'สิ่งที่วางแผนทำต่อ')}</span><ol>{project.nextSteps.map(item => <li key={item}>{item}</li>)}</ol></div>
            </div>
          </article>
        </div>
      </section>

      <section className="related-work section-shell">
        <div><span>{t('CONTINUE THE SYSTEM', 'ผลงานที่เกี่ยวข้อง')}</span><h2>{t('Other evidence.', 'ดูโครงการอื่น')}</h2></div>
        <div className="related-work__grid">
          {related.map(item => (
            <Link href={`/work/${item.id}`} key={item.id}>
              <span>{t('PROJECT', 'โครงการ')} {item.number} / {item.category}</span><strong><span lang="en">{item.title}</span></strong><small>{t('VIEW CASE STUDY', 'ดูกรณีศึกษา')} <ArrowUpRight size={14} /></small>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
