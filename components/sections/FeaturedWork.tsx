'use client';

import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import Link from 'next/link';
import SpotlightCard from '@/components/reactbits/SpotlightCard';
import ProjectVisual from '@/components/projects/ProjectVisual';
import { projects, type Project } from '@/data/content';
import { statusTh, translateIrrigation } from '@/data/irrigation-th';
import { useLanguage } from '@/components/layout/LanguageProvider';
import { EvidenceTag, SectionHeading, StatusBadge } from '@/components/ui/Primitives';

const otherCardsTh: Record<string, Partial<Project>> = {
  'rescue-robotics': {
    title: 'หุ่นยนต์ต่อสู้และกู้ภัย',
    category: 'หุ่นยนต์ × เครื่องกล × ระบบควบคุม',
    problem: 'ผมจะทำให้หุ่นยนต์เคลื่อนที่ได้และทนกับสภาพการแข่งขันได้อย่างไร',
    contribution: ['ขึ้นรูปชิ้นส่วน', 'ควบคุมมอเตอร์', 'ประกอบระบบ', 'ทดสอบต้นแบบ'],
    result: 'เราได้ประกอบและทดสอบต้นแบบ แล้วนำสิ่งที่เจอมาปรับทั้งกลไกและระบบควบคุมในรอบถัดไป',
    visualLabel: 'ต้นแบบหุ่นยนต์',
  },
  'book-detector': {
    title: 'ตรวจจับหนังสือด้วย Computer Vision',
    category: 'ซอฟต์แวร์ × AI × การมองเห็นของคอมพิวเตอร์',
    problem: 'ผมอยากรู้ว่าคอมพิวเตอร์จะหาหนังสือในภาพได้อย่างไร เลยลองทำระบบตรวจจับวัตถุตั้งแต่เตรียมข้อมูลจนถึงทดสอบโมเดล',
    contribution: ['เตรียมชุดข้อมูล', 'ทดสอบโมเดล', 'เชื่อมขั้นตอนประมวลผลภาพ'],
    result: 'ผมลองระบบกับภาพตัวอย่างได้แล้ว แต่ยังไม่มีชุดข้อมูลประเมินที่ตรวจสอบแล้ว จึงยังสรุปความแม่นยำไม่ได้',
    visualLabel: 'ทดสอบซอฟต์แวร์',
  },
};

export default function FeaturedWork() {
  const [expanded, setExpanded] = useState<string | null>(null);
  const reduce = useReducedMotion();
  const { language, t } = useLanguage();

  return (
    <section id="work" className="work-section section-shell" aria-labelledby="work-title">
      <SectionHeading
        label={t('SELECTED WORK // ENGINEERING EVIDENCE', 'ผลงานวิศวกรรม')}
        title={<><span id="work-title">{t('Different disciplines.', 'จากวงจรถึงโค้ด')}</span><br /><em>{t('One direction.', 'ผมได้ลองอะไรบ้าง')}</em></>}
        copy={t('These projects were built across different engineering domains, but together they form the foundation I am developing toward Agri-Robotics.', 'แต่ละงานสอนผมคนละเรื่อง ตั้งแต่ประกอบโครงหุ่นยนต์ไปจนถึงส่งค่าความชื้นจากไร่องุ่นขึ้นจอ ผมอยากเอาสิ่งที่เรียนรู้มารวมกันเพื่อสร้างหุ่นยนต์เกษตร')}
      />

      <div className="project-story-rail" lang="en" aria-label="Project disciplines converge toward Agri-Robotics">
        <span>MECHANICAL / ROBOTICS</span><i />
        <span>ELECTRONICS / IoT</span><i />
        <span>SOFTWARE / AI</span><b>=</b>
        <strong>AGRI-ROBOTICS DIRECTION</strong>
      </div>

      <div className="projects-list">
        {projects.map((source, index) => {
          const isTranslated = language === 'th';
          const project = isTranslated ? { ...translateIrrigation(source), ...otherCardsTh[source.id] } : source;
          const isExpanded = expanded === project.id;
          return (
            <motion.div
              key={project.id}
              initial={reduce ? false : { opacity: 0, y: 40 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-12% 0px' }}
              transition={{ duration: 0.7, delay: index * 0.08 }}
            >
              <SpotlightCard className={`project-spotlight ${isExpanded ? 'is-expanded' : ''}`} spotlightColor="rgba(0, 255, 102, 0.12)">
                <article className={`project-card project-card--${index + 1}`}>
                  <ProjectVisual project={project} />
                  <div className="project-card__content">
                    <div className="project-card__topline">
                      <span>{t('PROJECT', 'โครงการ')} {project.number}</span>
                      <StatusBadge>{language === 'th' ? statusTh[project.status] : project.status}</StatusBadge>
                    </div>
                    <p className="project-card__category" lang={isTranslated ? 'th' : 'en'}>{project.category}</p>
                    <h3 lang={isTranslated ? 'th' : 'en'}>{project.title}</h3>
                    <div className="project-card__problem">
                      <span>{t('PROBLEM', 'ปัญหา')}</span>
                      <p lang={isTranslated ? 'th' : 'en'}>{project.problem}</p>
                    </div>

                    <button
                      className="project-expand"
                      type="button"
                      aria-expanded={isExpanded}
                      aria-controls={`project-details-${project.id}`}
                      onClick={() => setExpanded(isExpanded ? null : project.id)}
                    >
                      <span>{isExpanded ? t('Close evidence', 'ซ่อนรายละเอียด') : t('Explore evidence', 'ดูหน้าที่และผลทดสอบ')}</span>
                      <ChevronDown size={17} aria-hidden="true" />
                    </button>

                    <AnimatePresence initial={false}>
                      <motion.div
                        id={`project-details-${project.id}`}
                        className="project-details"
                        initial={false}
                        animate={{ height: isExpanded ? 'auto' : undefined, opacity: isExpanded ? 1 : undefined }}
                        transition={{ duration: reduce ? 0 : 0.35 }}
                      >
                        <div className="project-details__grid">
                          <div>
                            <span>{t('MY CONTRIBUTION', 'สิ่งที่ผมรับผิดชอบ')}</span>
                            <ul lang={isTranslated ? 'th' : 'en'}>{project.contribution.map(item => <li key={item}>{item}</li>)}</ul>
                          </div>
                          <div>
                            <span>{t('OBSERVED RESULT', 'ผลที่สังเกตได้')}</span>
                            <p lang={isTranslated ? 'th' : 'en'}>{project.result}</p>
                          </div>
                        </div>
                        <div className="project-stack">
                          <span>{t('STACK', 'เครื่องมือ')}</span>
                          <div>{project.stack.map(item => <EvidenceTag key={item}>{item}</EvidenceTag>)}</div>
                        </div>
                      </motion.div>
                    </AnimatePresence>

                    <div className="project-card__footer">
                      <EvidenceTag><span lang={isTranslated ? 'th' : 'en'}>{project.visualLabel}</span></EvidenceTag>
                      <Link href={`/work/${project.id}`}>{t('VIEW CASE STUDY', 'อ่านเรื่องโปรเจกต์')} <ArrowUpRight size={15} aria-hidden="true" /></Link>
                    </div>
                  </div>
                </article>
              </SpotlightCard>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
