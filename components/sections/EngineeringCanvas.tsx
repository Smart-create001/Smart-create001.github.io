import Image from 'next/image';
import { profile } from '@/data/profile';
import { CornerMarks } from '@/components/ui/Primitives';

export default function EngineeringCanvas() {
  return (
    <div className="engineering-canvas">
      <CornerMarks />
      <span className="engine-core__orbit" aria-hidden="true" />
      <span className="engine-core__orbit engine-core__orbit--two" aria-hidden="true" />
      <Image
        className="engine-portrait"
        src="/images/warayut-cutout.webp"
        alt={profile.name}
        width={1122}
        height={1402}
        unoptimized
        loading="eager"
      />
      <div className="engine-core__label">
        <span>ENGINEER // SMART</span>
        <strong>SYSTEMS THINKING</strong>
      </div>
    </div>
  );
}
