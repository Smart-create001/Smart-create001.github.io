export type ProjectStatus = 'CONCEPT' | 'PROTOTYPE / TESTED' | 'TESTING' | 'DEPLOYED' | 'ITERATING';

export type Project = {
  id: string;
  number: string;
  category: string;
  title: string;
  status: ProjectStatus;
  problem: string;
  contribution: string[];
  result: string;
  stack: string[];
  visualType: 'irrigation' | 'robotics' | 'vision';
  heroImage?: string;
  gallery?: { src: string; alt: string; caption: string }[];
  evidence: string;
  visualLabel: string;
  summary: string;
  role: string;
  objective: string;
  system: { label: string; detail: string }[];
  decisions: { title: string; detail: string }[];
  evidenceItems: { claim: string; support: string; strength: 'OBSERVED' | 'TESTED' | 'USED IN BUILD' }[];
  lessons: string[];
  nextSteps: string[];
};

export const projects: Project[] = [
  {
    id: 'smart-irrigation',
    number: '01',
    category: 'AGRICULTURAL IoT × LoRa × AUTOMATION',
    title: 'Industrial Smart Irrigation System',
    status: 'PROTOTYPE / TESTED',
    problem: 'The vineyard previously irrigated by estimated volume for several hours every three days, with limited soil-moisture data. Resistive probes were vulnerable to corrosion and readings affected by fertilizer and soil minerals; ordinary wireless links were unreliable across the large, obstructed site.',
    contribution: ['C++ / Arduino Firmware', 'LoRa 923.2 MHz Network', 'Hardware & Power Integration', 'MQTT / NETPIE Gateway', 'Field Calibration & Testing'],
    result: 'The field prototype sent sensor data and pump status to NETPIE in real time over a tested 1.5–2 km LoRa link. A calibration fit with the agricultural team reached R² = 0.9351. AUTO/MANUAL testing confirmed that manual control suspends automatic pump operation. The system is currently paused because the field-node battery is depleted.',
    stack: ['Heltec WiFi LoRa 32 V3', 'ESP32 / SX1262', 'LoRa 923.2 MHz', 'RadioLib', 'U8g2', 'MQTT', 'NETPIE', 'Capacitive Soil Moisture v1.2'],
    visualType: 'irrigation',
    heroImage: '/images/projects/smart-irrigation/control-box-open.jpg',
    gallery: [
      { src: '/images/projects/smart-irrigation/control-box-installed.jpg', alt: 'Installed irrigation control enclosure in the vineyard', caption: 'Field control enclosure installed among the vineyard rows.' },
      { src: '/images/projects/smart-irrigation/netpie-dashboard.png', alt: 'NETPIE dashboard showing moisture, RSSI, pump status and control modes', caption: 'NETPIE dashboard with moisture, RSSI and AUTO / MANUAL controls.' },
      { src: '/images/projects/smart-irrigation/vineyard-installation.jpg', alt: 'Field device installed beside a vineyard irrigation line', caption: 'Field installation beside a vineyard irrigation line.' },
      { src: '/images/projects/smart-irrigation/lora-prototype.jpg', alt: 'Heltec LoRa board and antenna in a prototype enclosure', caption: 'LoRa board and antenna during prototype assembly.' },
      { src: '/images/projects/smart-irrigation/team-installation.jpg', alt: 'Project team working on the field control enclosure', caption: 'Team members assembling the field control unit.' },
      { src: '/images/projects/smart-irrigation/field-configuration.jpg', alt: 'Team member configuring the irrigation system on a laptop outdoors', caption: 'On-site configuration and testing.' }
    ],
    evidence: 'FIELD TESTED / 1.5–2 KM LoRa',
    visualLabel: 'FIELD PROTOTYPE',
    summary: 'A LoRa-based soil-moisture monitoring and irrigation-control prototype built and field-tested at Monsoon Valley Vineyard as a second-year Agricultural Instrumentation and IoT course project.',
    role: 'Member of LoRa Team 1. Developed embedded firmware and communication protocols, integrated gateway/cloud messaging, designed field-node power and enclosure integration, and supported calibration and field tests with the Capacitive Sensor 2 team.',
    objective: 'Measure soil moisture with a calibrated capacitive sensor and use a long-range LoRa link to monitor conditions and control irrigation through a cloud dashboard.',
    system: [
      { label: 'SENSOR NODE', detail: 'Capacitive Soil Moisture v1.2 reads field conditions; calibrated raw readings are converted to moisture percentage and sent as a compact LoRa message.' },
      { label: 'GATEWAY', detail: 'Heltec ESP32 / SX1262 receives LoRa packets, converts them to JSON, then publishes through MQTT over 2.4 GHz Wi-Fi to NETPIE.' },
      { label: 'CLOUD', detail: 'NETPIE dashboard displays soil moisture, RSSI and pump state in real time, and provides AUTO / MANUAL controls.' },
      { label: 'PUMP NODE', detail: 'Receives LoRa commands and switches the relay for drip irrigation near the grapevine canopy.' }
    ],
    decisions: [
      { title: 'Use a capacitive probe', detail: 'The team selected a capacitive moisture probe to avoid the corrosion issues reported with resistive probes in fertilized soil.' },
      { title: 'Use compact LoRa messages', detail: 'A star topology carries short sensor and pump-status messages over 923.2 MHz, with a gateway bridging the field network to Wi-Fi and MQTT.' },
      { title: 'Keep manual control authoritative', detail: 'AUTO / MANUAL logic was tested so that selecting manual mode suspends automatic pump operation and prevents conflicting commands.' },
      { title: 'Design for field protection', detail: 'The field control assembly used a weatherproof enclosure, 12 V battery, buck converter, circuit breaker, OLED and status LEDs.' }
    ],
    evidenceItems: [
      { claim: 'LoRa field communication reached 1.5–2 km.', support: 'Range and RSSI were tested between vineyard field nodes and the gateway.', strength: 'TESTED' },
      { claim: 'The moisture calibration fit reached R² = 0.9351.', support: 'Linear calibration equation y = -56.546x + 2831.1 was provided by the agricultural team.', strength: 'TESTED' },
      { claim: 'Manual mode suspends automatic pump operation.', support: 'AUTO / MANUAL control behavior was tested on the dashboard.', strength: 'TESTED' },
      { claim: 'The system saves water or labor.', support: 'No measured water-use or labor comparison was provided.', strength: 'OBSERVED' }
    ],
    lessons: [
      'Long-range communication, reliable power and practical field installation all matter to an outdoor IoT system.',
      'Sensor calibration and field testing are necessary before treating a moisture percentage as meaningful.',
      'Manual control needs clear priority over automatic behavior when an operator takes control.'
    ],
    nextSteps: ['Add solar charging and deep sleep to extend field-node battery life.', 'Add gateway auto-reconnect and offline / critical-moisture alerts.', 'Measure water use and operator workload before claiming agricultural impact.']
  },
  {
    id: 'rescue-robotics',
    number: '02',
    category: 'ROBOTICS × MECHANICAL × CONTROL',
    title: 'Combat / Rescue Robotics',
    status: 'PROTOTYPE / TESTED',
    problem: 'Building robust mobile robotic systems for demanding competition environments.',
    contribution: ['Mechanical Fabrication', 'Motor Control', 'Integration', 'Testing'],
    result: 'I competed in MRC2026 Combat 1.5 kg and reached the round of 8 from 32 entrants. The robot had intermittent control loss inside the arena and a BTS7960 drive module failed on site. Its PETG parts also broke under impacts. These failures showed me where the next electrical and mechanical revisions need to focus.',
    stack: ['Robotics', 'Fabrication', 'Motor Drivers', 'Mechanical Systems'],
    visualType: 'robotics',
    heroImage: '/images/projects/combat/02.webp',
    gallery: [
      { src: '/images/projects/combat/02.webp', alt: 'Completed combat robot on the workshop floor', caption: 'The assembled combat robot before competition.' },
      { src: '/images/projects/combat/06.webp', alt: 'Team members assembling the electronics in the 3D printed robot chassis', caption: 'Fitting and checking the electronics inside the chassis.' },
      { src: '/images/projects/combat/01.webp', alt: 'Robot chassis and drive components during assembly', caption: 'Checking the chassis and drive assembly.' },
      { src: '/images/projects/combat/10.webp', alt: 'PCB layout and motor driver board design', caption: 'PCB layout prepared to reduce the size of separate modules.' },
      { src: '/images/projects/combat/05.webp', alt: '3D CAD design of the combat robot chassis', caption: 'Chassis design in CAD.' },
      { src: '/images/projects/combat/09.webp', alt: 'Mechanical component model designed for fabrication', caption: 'A mechanical part prepared in CAD.' },
      { src: '/images/projects/combat/11.webp', alt: 'Assembled combat robot being inspected by the team', caption: 'Inspection and adjustment during assembly.' },
      { src: '/images/projects/combat/15.webp', alt: 'Team members working on the robot during development', caption: 'Working together on the prototype.' },
      { src: '/images/projects/combat/16.webp', alt: 'Robot club team at the MRC and robot challenge', caption: 'The team at the MRC and robot challenge.' },
      { src: '/images/projects/combat/13.webp', alt: 'Combat robot being tested in the competition arena', caption: 'Robot test inside the competition arena.' }
    ],
    evidence: 'PHYSICAL PROTOTYPE',
    visualLabel: 'REAL BUILD / PROTOTYPE',
    summary: 'A second-year club competition project with RB.KMITL. I worked on code and electronics for a 1.5 kg physical combat robot entered in MRC2026.',
    role: 'I wrote the i-BUS receiver code, motor ramp and PWM control, signal-loss emergency stop, and tuned the controls. I also helped design and assemble the PCB, solder and hot-air rework components, and test and revise the board.',
    objective: 'Build a robust mobile platform, expose real integration problems and use test evidence to guide the next iteration.',
    system: [
      { label: 'STRUCTURE', detail: 'Fabricated chassis and mechanical assembly' },
      { label: 'DRIVE', detail: 'Motors, drivers and power delivery' },
      { label: 'CONTROL', detail: 'Operator input and motor response' },
      { label: 'TEST', detail: 'Physical trials and iteration notes' }
    ],
    decisions: [
      { title: 'Build for access', detail: 'The prototype should allow fast inspection and adjustment during testing.' },
      { title: 'Use failure as a signal', detail: 'Thermal and loading problems become explicit questions for the next build.' },
      { title: 'Keep prototype claims bounded', detail: 'Physical testing is evidence of a working prototype, not evidence of field readiness.' }
    ],
    evidenceItems: [
      { claim: 'A physical mobile robot was assembled.', support: 'Mechanical fabrication and integration are documented project contributions.', strength: 'USED IN BUILD' },
      { claim: 'The drive system was tested.', support: 'Motor-control behavior was observed during physical trials.', strength: 'TESTED' },
      { claim: 'Field readiness remains unverified.', support: 'The trials covered motor response on the prototype. Field performance has yet to be validated.', strength: 'OBSERVED' }
    ],
    lessons: [
      'Mechanical access and serviceability matter during rapid iteration.',
      'Motor loading, driver selection and thermal behavior must be considered together.',
      'Integration quality is often limited by interfaces between disciplines.'
    ],
    nextSteps: ['Complete Prototype V0.4 thermal adjustments.', 'Create a repeatable motor-load test.', 'Document chassis revisions with real build evidence.']
  },
  {
    id: 'book-detector',
    number: '03',
    category: 'SOFTWARE × AI × VISION',
    title: 'AI Computer Vision Book Detector',
    status: 'TESTING',
    problem: 'Exploring machine perception through a working object-detection pipeline.',
    contribution: ['Dataset Preparation', 'Model Testing', 'Computer Vision Pipeline'],
    result: 'The pipeline can be tested on sample inputs. Accuracy is intentionally not claimed without a validated evaluation set.',
    stack: ['Python', 'Computer Vision', 'Object Detection'],
    visualType: 'vision',
    evidence: 'TESTED IN SOFTWARE',
    visualLabel: 'SOFTWARE TEST',
    summary: 'An early computer-vision pipeline exploring dataset preparation, object detection and honest evaluation boundaries.',
    role: 'Dataset preparation, model testing and computer-vision pipeline integration.',
    objective: 'Understand the complete perception workflow before claiming accuracy or production readiness.',
    system: [
      { label: 'INPUT', detail: 'Labeled image samples' },
      { label: 'MODEL', detail: 'Object-detection experiment' },
      { label: 'PIPELINE', detail: 'Python inference and result handling' },
      { label: 'REVIEW', detail: 'Visual inspection without invented metrics' }
    ],
    decisions: [
      { title: 'Show the evaluation gap', detail: 'The interface states clearly that no validated accuracy figure is available.' },
      { title: 'Treat data as engineering work', detail: 'Dataset preparation is documented as part of the project, not hidden behind the model.' },
      { title: 'Connect perception to future machines', detail: 'The experiment is positioned as a learning foundation for robotic sensing.' }
    ],
    evidenceItems: [
      { claim: 'The pipeline can run on sample inputs.', support: 'Software testing and detection output are documented.', strength: 'TESTED' },
      { claim: 'The workflow includes dataset preparation.', support: 'Dataset work is listed as a direct contribution.', strength: 'USED IN BUILD' },
      { claim: 'The detector has production-grade accuracy.', support: 'No validated evaluation set or accuracy metric is claimed.', strength: 'OBSERVED' }
    ],
    lessons: [
      'A visible detection result is not the same as a validated model.',
      'Dataset quality and test design determine whether an accuracy claim is meaningful.',
      'Perception experiments are most useful when connected to a physical system question.'
    ],
    nextSteps: ['Define a separate evaluation set.', 'Document failure examples and edge cases.', 'Test how the pipeline behaves under changing light and camera position.']
  }
];

export const subsystems = [
  { id: 'mechanical', label: 'MECHANICAL', tech: ['CNC', 'Welding', 'Fabrication', 'Robotics'], x: 14, y: 18, line: 'm' },
  { id: 'electronics', label: 'ELECTRONICS', tech: ['PCB', 'ESP32', 'Sensors', 'Motor Drivers'], x: 78, y: 18, line: 'e' },
  { id: 'iot', label: 'IoT', tech: ['MQTT', 'Telemetry', 'Monitoring', 'Control'], x: 8, y: 52, line: 'i' },
  { id: 'software', label: 'SOFTWARE', tech: ['Python', 'C++', 'Web Systems', 'Data'], x: 82, y: 52, line: 's' },
  { id: 'vision', label: 'AI / VISION', tech: ['OpenCV', 'Datasets', 'Detection', 'Perception'], x: 18, y: 84, line: 'v' },
  { id: 'agriculture', label: 'AGRICULTURE', tech: ['Field Work', 'Farmers', 'Workflow', 'Adoption'], x: 76, y: 84, line: 'a' }
] as const;

export const capabilities = [
  {
    number: '01',
    title: 'MECHATRONICS',
    statement: 'From physical structure to moving machines.',
    items: ['Mechanical Fabrication', 'CNC', 'Lathe', 'Welding', 'Mechanical Assembly', 'Robotics'],
    evidence: [
      { name: 'Welding', detail: 'USED IN ROBOTICS / STRUCTURAL BUILD' },
      { name: 'Fabrication', detail: 'USED IN PHYSICAL PROTOTYPES' }
    ]
  },
  {
    number: '02',
    title: 'ELECTRONICS & INDUSTRIAL IoT',
    statement: 'Connecting machines, sensors and control systems.',
    items: ['PCB Design', 'ESP32', 'Industrial Sensors', 'Motor Drivers', 'MQTT', 'Monitoring Systems'],
    evidence: [
      { name: 'ESP32', detail: 'USED IN MULTIPLE BUILDS' },
      { name: 'MQTT', detail: 'USED IN SMART IRRIGATION' }
    ]
  },
  {
    number: '03',
    title: 'SOFTWARE, AI & COMPUTER VISION',
    statement: 'Giving machines perception, logic and intelligence.',
    items: ['Python', 'C++', 'OpenCV', 'Object Detection', 'Data', 'Web Systems'],
    evidence: [
      { name: 'OpenCV', detail: 'USED IN 1 PROJECT / EARLY EXPERIMENTS' },
      { name: 'Python', detail: 'USED IN VISION TESTING' }
    ]
  }
];

export const labStatus = [
  { kind: 'BUILDING', title: 'Autonomous Mobile Robot Platform', status: 'PROTOTYPING' },
  { kind: 'LEARNING', title: 'ROS2 / Navigation / Autonomous Systems', status: 'EXPLORING' },
  { kind: 'RESEARCHING', title: 'Agricultural Manipulation & Harvesting Robotics', status: 'RESEARCHING' }
];

export const activities = [
  { kind: 'LATEST BUILD', title: 'Motor Control Experiment', when: '3 DAYS AGO' },
  { kind: 'LATEST NOTE', title: 'Understanding Autonomous Navigation', when: '1 WEEK AGO' },
  { kind: 'LATEST FIELD QUESTION', title: 'Which agricultural tasks are actually worth automating?', when: 'OPEN QUESTION' }
];

export const processSteps = ['BUILD', 'GET STUCK', 'QUESTION', 'LEARN', 'EXPERIMENT', 'FIX', 'ITERATE'];

export const roadmap = [
  { title: 'BUILD RELIABLE MACHINES', note: 'Create structures and control systems that survive repeat testing.' },
  { title: 'SENSE THE ENVIRONMENT', note: 'Capture useful signals from crops, machines and field conditions.' },
  { title: 'CONNECT SYSTEMS', note: 'Move information between sensors, control logic and operators.' },
  { title: 'AUTONOMOUS OPERATION', note: 'Develop navigation and decision-making with clear operating limits.' },
  { title: 'PHYSICAL INTERACTION', note: 'Manipulate real objects safely in unpredictable environments.' },
  { title: 'FIELD-READY AGRI-ROBOTICS', note: 'Integrate capability around farmer workflow and real field constraints.' }
];

export const researchQuestions = [
  'Where does autonomy actually reduce farmer workload?',
  'Which agricultural tasks are worth automating first?',
  'How should robots adapt to unpredictable agricultural environments?'
];

export type KnowledgeEntry = {
  slug: string;
  type: string;
  title: string;
  status: string;
  evidence: string;
  source: string;
  interpretation: string;
  question: string;
  summary: string;
  observations: string[];
  nextAction: string;
  relatedProjects: string[];
};

export const knowledge: KnowledgeEntry[] = [
  {
    slug: 'farmer-workflow-before-automation',
    type: 'FIELD NOTE',
    title: 'Understanding farmer workflow before designing automation',
    status: 'OBSERVING',
    evidence: 'FIELD QUESTION',
    source: '',
    interpretation: '',
    question: 'Where does a farmer lose time, energy or attention before technology is introduced?',
    summary: 'A field-first note for mapping tasks, constraints and adoption friction before selecting a robotic solution.',
    observations: ['Start with the existing workflow.', 'Separate repeated physical work from occasional difficult work.', 'Ask what happens when the system fails or needs maintenance.'],
    nextAction: 'Create a structured field-observation sheet and validate it with real farmer conversations.',
    relatedProjects: ['smart-irrigation']
  },
  {
    slug: 'autonomous-navigation-learning-map',
    type: 'LEARNING NOTE',
    title: 'What I currently understand about autonomous navigation',
    status: 'LEARNING',
    evidence: 'EARLY EXPLORATION',
    source: '',
    interpretation: '',
    question: 'Which navigation capabilities are required before a mobile robot can operate safely in a useful environment?',
    summary: 'An early map of localization, perception, planning and control—kept explicitly separate from proven implementation.',
    observations: ['Navigation is a system, not a single algorithm.', 'Operating assumptions need to be visible.', 'Simulation evidence and physical test evidence should remain distinct.'],
    nextAction: 'Build a small ROS2 learning environment and document each assumption as it becomes testable.',
    relatedProjects: ['rescue-robotics']
  },
  {
    slug: 'motor-control-test-04',
    type: 'EXPERIMENT',
    title: 'Motor Control Test #04',
    status: 'TESTING',
    evidence: 'TESTED ONCE',
    source: '',
    interpretation: '',
    question: 'Why did the motor driver temperature increase beyond expected behavior?',
    summary: 'A single-run test log that turns an overheating observation into a more focused investigation.',
    observations: ['Thermal behavior increased under load.', 'A single run is not enough for a generalized conclusion.', 'Current draw, loading and cooling need to be checked together.'],
    nextAction: 'Repeat the test with controlled load, current measurement and a documented cooling configuration.',
    relatedProjects: ['rescue-robotics']
  },
  {
    slug: 'harvesting-robots-thai-farms',
    type: 'RESEARCH NOTE',
    title: 'Agricultural Harvesting Robots: What could apply to Thai farms?',
    status: 'EXPLORING',
    evidence: 'LITERATURE REVIEW',
    source: 'Harvesting robots combine perception, planning and compliant physical interaction.',
    interpretation: 'The useful question is not only whether a robot can harvest, but whether its workflow fits Thai field conditions.',
    question: 'Which parts of harvesting robotics transfer to Thai farm conditions, and which assumptions must be redesigned?',
    summary: 'A research framing note connecting global robotics capability with local workflow, crop and adoption constraints.',
    observations: ['Technical capability does not guarantee workflow fit.', 'Environmental unpredictability changes the manipulation problem.', 'Maintenance and operator experience shape adoption.'],
    nextAction: 'Compare one crop workflow against specific perception and manipulation requirements.',
    relatedProjects: ['book-detector', 'rescue-robotics']
  }
];

export const labExperiments = [
  { id: 'EXP-004', title: 'Motor Control Load Test', state: 'RETEST PLANNED', evidence: 'TESTED ONCE', signal: 'THERMAL' },
  { id: 'EXP-005', title: 'ROS2 Navigation Learning Map', state: 'EXPLORING', evidence: 'EARLY NOTE', signal: 'AUTONOMY' },
  { id: 'EXP-006', title: 'Field Workflow Interview Frame', state: 'PREPARING', evidence: 'QUESTION', signal: 'AGRICULTURE' }
];

export const trail = [
  'Motor Overheating',
  'Current Draw Question',
  'Motor Driver Note',
  'Cooling Experiment',
  'Prototype V0.4'
];
