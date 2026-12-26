'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/components/layout/LanguageProvider';
import type { Project } from '@/data/content';
import './combat.css';

export default function CombatStory({ project }: { project: Project }) {
  const { t } = useLanguage();
  const dialog = useRef<HTMLDialogElement>(null);
  const start = useRef(0);
  const [index, setIndex] = useState(0);
  const captions = [
    t('PCB routing around the ESP32', 'ลายวงจรรอบตำแหน่ง ESP32'),
    t('The assembled robot, viewed from the front', 'หุ่นยนต์ที่ประกอบเสร็จแล้ว มองจากด้านหน้า'),
    t('3D preview of the control board', 'ภาพจำลองสามมิติของบอร์ดควบคุม'),
    t('Chassis with wiring exposed on the green table', 'เปิดฝาหุ่นให้เห็นสายไฟบนโต๊ะสีเขียว'),
    t('Chassis model on the CAD screen', 'แบบโครงหุ่นบนจอคอมพิวเตอร์'),
    t('Checking the wiring with the cover off', 'ตรวจสายไฟในตัวหุ่นหลังเปิดฝา'),
    t('A close look at the wheel and side frame', 'มุมใกล้ของล้อและโครงด้านข้าง'),
    t('Two robots inside the competition enclosure', 'หุ่นยนต์สองตัวในตู้แข่งขัน'),
    t('CAD model of a cutout plate', 'แบบ CAD ของแผ่นชิ้นงานที่เจาะช่องตรงกลาง'),
    t('Red and green chassis parts on the workbench', 'ชิ้นส่วนโครงสีแดงและเขียวบนโต๊ะประกอบ'),
    t('Open chassis and battery on the bench', 'ตัวหุ่นที่เปิดฝาไว้และแบตเตอรี่บนโต๊ะ'),
    t('CNC machine in the workshop', 'เครื่อง CNC ในโรงฝึกงาน'),
    t('The robot on the floor beside the team', 'หุ่นบนพื้นข้างสมาชิกทีม'),
    t('Board layout with component positions and dimensions', 'ตำแหน่งอุปกรณ์และขนาดบอร์ดในแบบ PCB'),
    t('Club members checking the robot together', 'สมาชิกชมรมช่วยกันตรวจหุ่น'),
    t('Group photo at MRC2026', 'ภาพหมู่ที่งาน MRC2026'),
  ];
  const chapters: [string, string, number[]][] = [
    [t('One month to compete', 'หนึ่งเดือนก่อนลงสนาม'), t('During my second-year break, our club team had one month for design and testing. The rules allowed physical contact only. The aim was to leave the other robot unable to travel in a straight line for ten seconds.', 'ช่วงปิดเทอมปี 2 ทีมเรามีเวลาหนึ่งเดือนตั้งแต่ออกแบบจนถึงทดสอบ กติกาให้ปะทะกันทางกายภาพเท่านั้น เป้าหมายคือทำให้หุ่นอีกฝ่ายเคลื่อนที่เป็นเส้นตรงไม่ได้เป็นเวลา 10 วินาที'), [15]],
    [t('My role', 'ส่วนที่ผมรับผิดชอบ'), project.role + t(' I used Claude Code to help with programming, which gave me time to work alongside the electronics team.', ' ผมใช้ Claude Code ช่วยเขียนโค้ด เลยมีเวลาไปช่วยเพื่อนฝั่งอิเล็กทรอนิกส์มากขึ้น'), [6,11]],
    [t('Working within 1.5 kg', 'ทำอย่างไรให้อยู่ในพิกัด 1.5 กก.'), t('The club contributed ฿5,000. We covered the balance, bringing the total to just over ฿12,000. With that budget we printed most of the body and pulleys in PETG. It felt stiff on the bench, but parts fractured on impact in the arena.', 'ชมรมสนับสนุน 5,000 บาท พวกเราออกส่วนที่เหลือเอง รวมแล้วประมาณหนึ่งหมื่นสองพันกว่าบาท ด้วยงบที่มี ทีมเลยพิมพ์ตัวถังและมู่เล่เกือบทั้งหมดด้วย PETG ตอนจับชิ้นงานผมรู้สึกว่ามันแข็งดี แต่พอลงสนามชิ้นส่วนกลับแตกเมื่อโดนกระแทก'), [5,9,12,10]],
    [t('From modules to a single PCB', 'จากหลายโมดูลสู่บอร์ดเดียว'), project.problem + t(' I helped draw the schematic and route the board, then used hot air and a soldering iron to transfer chips from the modules. We damaged several ICs during rework.', ' ผมช่วยเขียน schematic และวางลายวงจร ใช้ลมร้อนกับหัวแร้งย้ายชิปจากโมดูลเดิมมาลงบอร์ดใหม่ ระหว่างถอดและบัดกรีเราทำ IC เสียไปหลายตัว'), [1,14,3]],
    [t('Tuning the controls', 'ปรับให้คนบังคับขับถนัด'), t('The Flysky FS-i6X communicated by radio with the FS-iA6B receiver. My ESP32 code read i-BUS data from the receiver. I tuned acceleration and deceleration with the driver, adjusted PWM in the 8–16 kHz range and programmed stops for signal loss and the emergency switch.', 'รีโมต Flysky FS-i6X ส่งสัญญาณวิทยุให้ตัวรับ FS-iA6B ผมเขียนโค้ดให้ ESP32 อ่านค่าจากตัวรับผ่าน i-BUS แล้วลองปรับการเร่งและผ่อนความเร็วกับคนบังคับจนเข้ามือ ผมปรับ PWM ในช่วง 8–16 kHz และเขียนให้หุ่นหยุดเมื่อสัญญาณขาดหรือกดปุ่มฉุกเฉิน'), [4,7]],
    [t('What failed on the bench', 'ปัญหาที่เจอตอนลองบอร์ด'), t('The linear regulator ran hot and the 5 V supply fluctuated. I also noticed intermittent control with the receiver close to a brushed motor. I suspected electromagnetic interference, but we never confirmed the cause.', 'ตอนทดสอบบอร์ด ผมเจอว่า linear regulator ร้อนและไฟ 5 V แกว่ง อีกอาการหนึ่งคือหุ่นตอบสนองติด ๆ ขัด ๆ เมื่อตัวรับอยู่ใกล้มอเตอร์แปรงถ่าน ผมสงสัยเรื่องสัญญาณรบกวนทางแม่เหล็กไฟฟ้า (EMI) แต่ยังไม่ได้ยืนยันสาเหตุ'), [13]],
    [t('Inside the arena', 'พอเข้าตู้แข่งขัน'), t('The controls cut out intermittently in the enclosure. A BTS7960 driver chip that had worked in testing failed at the venue, so we had to troubleshoot on site.', 'พอเข้าไปในตู้แข่ง สัญญาณควบคุมก็ขาด ๆ หาย ๆ แถมชิปไดรเวอร์ BTS7960 ที่เพิ่งทดสอบผ่านกลับเสียหน้างาน เราต้องช่วยกันไล่หาปัญหาระหว่างแข่ง'), [8]],
    [t('Quarterfinals · 32 teams', 'รอบ 8 ทีมสุดท้าย จาก 32 ทีม'), project.result, [16]],
    [t('What I took away', 'สิ่งที่ผมได้จากสนามนี้'), t('I used to judge a board by whether it worked on the bench. Now I also think about what happens with the motors running, how the supply behaves under load and whether I can reach a failed chip during a match.', 'เมื่อก่อนผมดูว่าบอร์ดทำงานได้บนโต๊ะหรือเปล่า พอผ่านสนามนี้ผมเริ่มคิดไกลขึ้นว่า ตอนมอเตอร์หมุนไฟจะนิ่งไหม คนบังคับยังสั่งงานได้หรือเปล่า แล้วถ้าชิปเสียตอนแข่ง ผมจะเข้าถึงมันได้ง่ายแค่ไหน'), []],
  ];
  const order = [2, ...chapters.flatMap(chapter => chapter[2])];
  const src = (id: number) => '/images/projects/combat/' + String(id).padStart(2, '0') + '.webp';
  const move = (delta: number) => setIndex(i => (i + delta + order.length) % order.length);
  function photo(id: number) {
    return <figure key={id}>
      <button type="button" onClick={() => { setIndex(order.indexOf(id)); dialog.current?.showModal(); }}>
        <img src={src(id)} alt={captions[id-1]} loading={id === 2 ? 'eager' : 'lazy'} />
        <span aria-hidden="true">↗</span>
      </button>
      <figcaption>{captions[id-1]}</figcaption>
    </figure>;
  }
  return <main id="main-content" className="combat section-shell">
    <header>
      <div>
        <Link href="/work">← {t('All projects', 'ผลงานทั้งหมด')}</Link>
        <p>MRC2026 &nbsp; / &nbsp; <a href="https://www.instagram.com/rb.kmitl/">RB.KMITL ↗</a></p>
        <h1>{project.title}</h1>
        <dl>{[
          [t('Result','ผลการแข่งขัน'),project.evidence],
          [t('Weight class','รุ่นน้ำหนัก'),t('1.5 kg','1.5 กก.')],
          [t('Development','ระยะพัฒนา'),t('1 month','1 เดือน')],
          [t('My role','หน้าที่ของผม'),t('Coding & electronics','โค้ดและวงจร')],
        ].map(([key,value]) => <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl>
      </div>
      {photo(2)}
    </header>
    {chapters.map(([title,body,ids]) => <section key={title}>
      <div><h2>{title}</h2><p>{body}</p></div>
      {ids.length > 0 && <div className="combat-photos">{ids.map(photo)}</div>}
    </section>)}
    <Link href="/work">← {t('All projects', 'ผลงานทั้งหมด')}</Link>
    <dialog ref={dialog} aria-label={t('Project photos','ภาพโครงการ')} onKeyDown={e => {
      if (e.key === 'ArrowLeft') move(-1);
      if (e.key === 'ArrowRight') move(1);
    }}>
      <img src={src(order[index])} alt={captions[order[index]-1]}
        onTouchStart={e=>{start.current=e.touches[0].clientX}}
        onTouchEnd={e=>{const d=start.current-e.changedTouches[0].clientX; if(Math.abs(d)>50) move(Math.sign(d))}} />
      <p aria-live="polite">{index+1} / {order.length} · {captions[order[index]-1]}</p>
      <button onClick={()=>move(-1)} aria-label={t('Previous','ก่อนหน้า')}>←</button>
      <button onClick={()=>dialog.current?.close()}>{t('Close','ปิด')}</button>
      <button onClick={()=>move(1)} aria-label={t('Next','ถัดไป')}>→</button>
    </dialog>
  </main>;
}
