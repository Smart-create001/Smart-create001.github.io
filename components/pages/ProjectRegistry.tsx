'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Filter, Layers3 } from 'lucide-react';
import SpotlightCard from '@/components/reactbits/SpotlightCard';
import ProjectVisual from '@/components/projects/ProjectVisual';
import { EvidenceTag, StatusBadge } from '@/components/ui/Primitives';
import { projects } from '@/data/content';
import { statusTh, translateIrrigation } from '@/data/irrigation-th';
import { useLanguage } from '@/components/layout/LanguageProvider';

const filters = [
  { id: 'ALL', en: 'ALL EVIDENCE', th: 'ทั้งหมด' },
  { id: 'HARDWARE', en: 'HARDWARE / IoT', th: 'ฮาร์ดแวร์ / IoT' },
  { id: 'ROBOTICS', en: 'ROBOTICS', th: 'หุ่นยนต์' },
  { id: 'SOFTWARE', en: 'SOFTWARE / AI', th: 'ซอฟต์แวร์ / AI' }
];

const projectDomain: Record<string, string> = {
  'smart-irrigation': 'HARDWARE',
  'rescue-robotics': 'ROBOTICS',
  'book-detector': 'SOFTWARE'
};

export default function ProjectRegistry() {
  const [filter, setFilter] = useState('ALL');
  const { language, t } = useLanguage();
  const visible = useMemo(
    () => projects.filter(project => filter === 'ALL' || projectDomain[project.id] === filter),
    [filter]
  );

  return (
    <section className="registry section-shell" aria-labelledby="registry-title">
      <div className="registry__toolbar">
        <div>
          <span><Layers3 size={14} /> {t('PROJECT REGISTRY', 'รายการผลงาน')}</span>
          <strong id="registry-title">{visible.length.toString().padStart(2, '0')} {t('RECORDS VISIBLE', 'โครงการที่แสดง')}</strong>
        </div>
        <div className="registry__filters" aria-label={t('Filter projects', 'ตัวกรองผลงาน')}>
          <Filter size={14} aria-hidden="true" />
          {filters.map(item => (
            <button
              key={item.id}
              type="button"
              className={filter === item.id ? 'is-active' : ''}
              aria-pressed={filter === item.id}
              onClick={() => setFilter(item.id)}
            >
              {t(item.en, item.th)}
            </button>
          ))}
        </div>
      </div>

      <div className="registry__grid" aria-live="polite">
        {visible.map(source => {
          const isTranslated = language === 'th' && source.id === 'smart-irrigation';
          const project = isTranslated ? translateIrrigation(source) : source;
          return (
            <SpotlightCard key={project.id} className="registry-card" spotlightColor="rgba(0, 255, 102, 0.1)">
              <article>
                <ProjectVisual project={project} compact />
                <div className="registry-card__body">
                  <div className="registry-card__meta">
                    <span>{t('PROJECT', 'โครงการ')} {project.number}</span>
                    <StatusBadge>{language === 'th' ? statusTh[project.status] : project.status}</StatusBadge>
                  </div>
                  <p lang={isTranslated ? 'th' : 'en'}>{project.category}</p>
                  <h2 lang={isTranslated ? 'th' : 'en'}>{project.title}</h2>
                  <div className="registry-card__problem"><span>{t('ENGINEERING PROBLEM', 'ปัญหาที่แก้')}</span><p lang={isTranslated ? 'th' : 'en'}>{project.problem}</p></div>
                  <div className="registry-card__evidence">
                    <EvidenceTag><span lang={isTranslated ? 'th' : 'en'}>{project.visualLabel}</span></EvidenceTag>
                    <span lang={isTranslated ? 'th' : 'en'}>{project.evidence}</span>
                  </div>
                  <Link href={`/work/${project.id}`}>
                    <span>{t('OPEN CASE STUDY', 'เปิดกรณีศึกษา')}</span><ArrowUpRight size={17} />
                  </Link>
                </div>
              </article>
            </SpotlightCard>
          );
        })}
      </div>

      <div className="evidence-legend" lang="en" aria-label="Visual evidence legend">
        <div><span>REAL BUILD</span><p>Physical work exists; replace placeholders with Smart&apos;s own photography.</p></div>
        <div><span>PROTOTYPE</span><p>Working test evidence, with version and operating limits shown.</p></div>
        <div><span>SOFTWARE TEST</span><p>Pipeline evidence without invented accuracy or deployment claims.</p></div>
        <div><span>VISION / CONCEPT</span><p>Future direction kept visually separate from completed work.</p></div>
      </div>
    </section>
  );
}
