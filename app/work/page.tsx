import type { Metadata } from 'next';
import RouteIntro from '@/components/layout/RouteIntro';
import ProjectRegistry from '@/components/pages/ProjectRegistry';

export const metadata: Metadata = {
  title: 'Engineering Work',
  description: 'Real builds, tested prototypes and software experiments forming Smart’s foundation toward Agri-Robotics.'
};

export default function WorkPage() {
  return (
    <main id="main-content" className="route-page">
      <RouteIntro
        eyebrow="SELECTED WORK // ENGINEERING EVIDENCE"
        title="Different disciplines."
        accent="One direction."
        copy="Three projects across physical machines, connected control and machine perception—presented with claims limited to the evidence currently available."
        meta={['03 PROJECTS', 'REAL BUILD → TESTING', 'AGRI-ROBOTICS FOUNDATION']}
        thai={{
          eyebrow: 'ผลงานวิศวกรรม',
          title: 'ผลงานของผม',
          accent: 'จากต้นแบบสู่ภาคสนาม',
          copy: 'สามโครงการจากงานเครื่องกล ระบบควบคุมผ่านเครือข่าย และคอมพิวเตอร์วิทัศน์ พร้อมผลที่ทดสอบได้จริง',
          meta: ['3 โครงการ', 'ต้นแบบและผลทดสอบ', 'พื้นฐานสู่หุ่นยนต์เกษตร'],
        }}
      />
      <ProjectRegistry />
    </main>
  );
}
