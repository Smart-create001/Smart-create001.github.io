import type { Metadata } from 'next';
import AboutContent from '@/components/pages/AboutContent';

export const metadata: Metadata = {
  title: 'About Smart',
  description: 'The student engineer behind SMART_TECH and the honest path toward Agri-Robotics.'
};

export default function AboutPage() {
  return <AboutContent />;
}
