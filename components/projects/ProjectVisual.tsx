'use client';

import { Cpu, Droplets, ScanLine } from 'lucide-react';
import type { Project } from '@/data/content';
import { useLanguage } from '@/components/layout/LanguageProvider';

export default function ProjectVisual({
  project,
  compact = false
}: {
  project: Project;
  compact?: boolean;
}) {
  const { language, t } = useLanguage();
  const thai = language === 'th' && project.visualType !== 'vision';

  if (project.visualType === 'robotics' && project.heroImage) {
    return (
      <figure className="combat-cover">
        <img src={project.heroImage} alt={t('Assembled MRC2026 combat robot', 'หุ่นยนต์ต่อสู้ MRC2026 ที่ประกอบเสร็จแล้ว')} loading="lazy" />
        <figcaption>MRC2026 · {project.evidence}</figcaption>
      </figure>
    );
  }

  return (
    <div
      className={`project-visual project-visual--${project.visualType} ${project.heroImage ? 'project-visual--photo' : ''} ${compact ? 'project-visual--compact' : ''}`}
      lang={thai ? 'th' : 'en'}
      aria-label={project.heroImage ? t('Field photograph', 'ภาพถ่ายภาคสนาม') : t('Concept illustration', 'ภาพประกอบแนวคิด')}
    >
      {project.heroImage ? <img className="project-visual__photo" src={project.heroImage} alt={project.visualType === 'robotics' ? t('Combat robot built for the MRC2026 competition', 'หุ่นยนต์ Combat ที่ประกอบเพื่อแข่งขัน MRC2026') : t('Open field control enclosure with LoRa board, battery, converter and circuit breaker', 'ภายในตู้ควบคุมภาคสนามมีบอร์ด LoRa แบตเตอรี่ ตัวแปลงแรงดัน และเบรกเกอร์')} loading={compact ? 'lazy' : 'eager'} /> : null}
      <div className="project-visual__meta">
        <span>{project.visualLabel}</span>
        <span>{project.heroImage ? t('REAL PROJECT PHOTOGRAPH', 'ภาพถ่ายจากโครงการ') : t('CONCEPT ILLUSTRATION', 'ภาพประกอบแนวคิด')}</span>
      </div>
      {project.visualType === 'irrigation' && !project.heroImage ? (
        <div className="irrigation-diagram" aria-hidden="true">
          <span className="tank"><i /></span>
          <span className="pipe pipe--one" />
          <span className="pipe pipe--two" />
          <span className="valve valve--one" />
          <span className="valve valve--two" />
          <span className="field-row field-row--one" />
          <span className="field-row field-row--two" />
          <span className="field-row field-row--three" />
          <span className="telemetry"><Droplets size={20} /><b>FLOW ACTIVE</b><small>REMOTE CONTROL</small></span>
        </div>
      ) : null}
      {project.visualType === 'robotics' && !project.heroImage ? (
        <div className="robot-diagram" aria-hidden="true">
          <span className="robot-wheel robot-wheel--a" />
          <span className="robot-wheel robot-wheel--b" />
          <span className="robot-chassis"><i /><b /></span>
          <span className="robot-arm"><i /></span>
          <span className="robot-dimension robot-dimension--x">CHASSIS / TEST UNIT</span>
          <span className="robot-dimension robot-dimension--y">DRIVE</span>
          <span className="robot-chip"><Cpu size={18} /><small>MOTOR CONTROL</small></span>
        </div>
      ) : null}
      {project.visualType === 'vision' ? (
        <div className="vision-diagram" aria-hidden="true">
          <span className="vision-book vision-book--one" />
          <span className="vision-book vision-book--two" />
          <span className="vision-box"><b>BOOK</b><small>TEST DETECTION</small></span>
          <span className="vision-scan" />
          <span className="vision-console"><ScanLine size={19} /><b>PIPELINE RUNNING</b><small>NO ACCURACY CLAIMED</small></span>
        </div>
      ) : null}
      <div className="project-visual__caption">
        <span>{project.heroImage ? project.visualType === 'robotics' ? t('MRC2026 · Combat 1.5 kg', 'MRC2026 · Combat 1.5 กก.') : t('Field control enclosure / Monsoon Valley Vineyard', 'ตู้ควบคุมภาคสนาม / ไร่องุ่น Monsoon Valley') : project.visualType === 'robotics' ? t('Chassis and drive system', 'โครงรถและชุดขับ') : t('Object detection', 'การตรวจจับวัตถุ')}</span>
        <span>{project.evidence}</span>
      </div>
    </div>
  );
}
