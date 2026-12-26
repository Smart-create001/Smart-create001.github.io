import type { Project } from './content';
import { translateIrrigation } from './irrigation-th';

export { statusTh } from './irrigation-th';

const roboticsTh = {
  title: 'หุ่นยนต์ต่อสู้รุ่น 1.5 กก.',
  problem: 'โมดูลอิเล็กทรอนิกส์กินพื้นที่จนเราเสี่ยงต้องขยายโครงและเกินพิกัด 1.5 กก. ผมเลยช่วยออกแบบ PCB เพื่อรวมอุปกรณ์ไว้บนบอร์ดเดียว',
  contribution: ['เขียนโปรแกรมควบคุม', 'ปรับการตอบสนองของมอเตอร์', 'ระบบหยุดฉุกเฉิน', 'ออกแบบและบัดกรี PCB', 'ตรวจแก้วงจร'],
  result: 'ทีมเราเข้ารอบ 8 ทีมสุดท้ายจาก 32 ทีม หุ่นเสียหายหนักจากการแข่งขันและตอนนี้ใช้งานไม่ได้แล้ว',
  evidence: 'รอบ 8 ทีมจาก 32 ทีม',
  summary: 'ช่วงปิดเทอมปี 2 ผมใช้เวลาหนึ่งเดือนกับชมรม RB.KMITL ออกแบบและทดสอบหุ่นยนต์ต่อสู้ ทีมเราเข้ารอบ 8 ทีมสุดท้ายจาก 32 ทีม',
  role: 'ผมรับผิดชอบเขียนโปรแกรมควบคุมหุ่น และช่วยออกแบบ ประกอบ และแก้ปัญหาวงจรอิเล็กทรอนิกส์',
} satisfies Partial<Project>;

export function translateProject(project: Project): Project {
  if (project.id === 'rescue-robotics') return { ...project, ...roboticsTh };
  return translateIrrigation(project);
}
