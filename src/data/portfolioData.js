export const PROFILE = {
  name: 'Sai Yashwanth',
  initials: 'SY',
  profession: 'Mechanical Engineering Student',
  headline: 'Engineering Ideas Into Reality.',
  subtitle: 'Mechanical Engineering Student | Aspiring Design Engineer | Innovator.',
  homeLocation: 'Nellore, Andhra Pradesh, India',
  university: 'Mohan Babu University, Tirupati, Andhra Pradesh, India',
  degree: 'B.Tech in Mechanical Engineering',
  expectedGraduation: '2027',
  summary:
    'I am a passionate and motivated Mechanical Engineering student interested in mechanical design, automobile engineering, manufacturing technology, advanced materials, and innovation. I enjoy solving engineering problems, exploring emerging technologies, and developing practical engineering solutions.',
  careerObjective:
    'Aspiring Mechanical Design & Product Development Engineer aiming to apply CAD modeling, manufacturing fundamentals, and advanced materials engineering to create reliable, efficient, and real-world mechanical solutions.',
  interests: [
    'Mechanical Design',
    'Automobile Engineering',
    'Manufacturing Technology',
    'Advanced Materials',
    'Product Innovation',
  ],
  careerGoals: [
    'Design Engineer (CAD & Mechanical Systems)',
    'Automotive & Mobility Engineering',
    'Biocomposites & Advanced Materials R&D',
    'Practical Mechanization & Prototyping',
  ],
  resumeFileName: 'Sai_Yashwanth_Mechanical_Engineering_Resume.pdf',
};

export const CONTACT = {
  email: 'yashwanths057@gmail.com',
  phone: '+91 9701983755',
  phoneHref: 'tel:+919701983755',
  gmailComposeUrl:
    'https://mail.google.com/mail/?view=cm&fs=1&to=yashwanths057@gmail.com',
  mailtoUrl: 'mailto:yashwanths057@gmail.com',
  linkedin: 'https://www.linkedin.com/in/sai-yashwanth-5901532a6',
  linkedinHandle: 'linkedin.com/in/sai-yashwanth-5901532a6',
  github: 'https://github.com/yashwanthsai007',
  githubHandle: 'github.com/yashwanthsai007',
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Domains', href: '#domains' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export const CORE_DOMAINS = [
  {
    number: '01',
    title: 'Mechanical Design & CAD',
    tag: 'DESIGN ENGINEERING',
    text: 'Developing component assemblies, technical drawings, and practical mechanical layouts using SolidWorks, AutoCAD, and core engineering drawing standards.',
    highlights: ['SolidWorks Assemblies', 'AutoCAD Drafting', 'Engineering Drawing'],
  },
  {
    number: '02',
    title: 'Automobile & Drivetrain Systems',
    tag: 'MOBILITY & POWER',
    text: 'Exploring vehicle subsystems, power transmission, single-belt tracked locomotion, and compact electric actuation mechanisms built for field reliability.',
    highlights: ['Tracked Locomotion', 'Power Transmission', 'Electric Actuation'],
  },
  {
    number: '03',
    title: 'Manufacturing & Product Development',
    tag: 'FABRICATION & BUILD',
    text: 'Translating concepts from initial requirements into manufacturable assemblies using foundational machining, material selection, and iterative prototyping.',
    highlights: ['Manufacturing Basics', 'Design for Assembly', 'Prototyping'],
  },
  {
    number: '04',
    title: 'Advanced Materials & Biocomposites',
    tag: 'MATERIALS RESEARCH',
    text: 'Investigating natural fiber-reinforced epoxy biocomposites with nano-ceramic surface coatings and ML-assisted performance modeling for biomedical applications.',
    highlights: ['Hemp-Epoxy Laminates', 'nHA / ZnO Coatings', 'ML Prediction'],
  },
];

// Technical (7), Software (3), Co-Curricular (3 total with shared Problem Solving -> 12 unique skills in All)
export const SKILLS_DATA = [
  {
    id: 'mechanical-design',
    name: 'Mechanical Design',
    categories: ['Technical'],
    icon: 'gear',
    levelLabel: 'Core Domain',
    segments: 4,
    summary: 'Component sizing, mechanism layout, structural thinking, and functional part design.',
  },
  {
    id: 'automobile-engineering',
    name: 'Automobile Engineering',
    categories: ['Technical'],
    icon: 'chassis',
    levelLabel: 'Core Domain',
    segments: 4,
    summary: 'Drivetrain principles, chassis geometry, traction systems, and automotive fundamentals.',
  },
  {
    id: 'manufacturing-fundamentals',
    name: 'Manufacturing Fundamentals',
    categories: ['Technical'],
    icon: 'lathe',
    levelLabel: 'Applied Practice',
    segments: 4,
    summary: 'Machining processes, forming, joining, tolerances, and workshop fabrication workflows.',
  },
  {
    id: 'engineering-drawing',
    name: 'Engineering Drawing',
    categories: ['Technical'],
    icon: 'blueprint',
    levelLabel: 'Core Domain',
    segments: 4,
    summary: 'Orthographic projections, isometric views, sectioning, and dimensioning standards.',
  },
  {
    id: 'material-science',
    name: 'Material Science',
    categories: ['Technical'],
    icon: 'crystal',
    levelLabel: 'Research Focus',
    segments: 4,
    summary: 'Structure-property relationships, biocomposites, surface coatings, and material selection.',
  },
  {
    id: 'problem-solving',
    name: 'Problem Solving',
    categories: ['Technical', 'Co-Curricular'],
    icon: 'compass',
    levelLabel: 'Cross-Functional',
    segments: 4,
    summary: 'Root-cause breakdown, analytical trade-offs, and practical engineering decision-making.',
  },
  {
    id: 'product-development',
    name: 'Product Development',
    categories: ['Technical'],
    icon: 'prototype',
    levelLabel: 'Applied Practice',
    segments: 3,
    summary: 'Concept ideation, mechanism prototyping, iterative refinement, and real-world usability.',
  },
  {
    id: 'autocad',
    name: 'AutoCAD',
    categories: ['Software'],
    icon: 'drafting',
    levelLabel: '2D Drafting',
    segments: 4,
    summary: 'Precision 2D technical schematics, orthographic layouts, and annotated engineering sheets.',
  },
  {
    id: 'solidworks',
    name: 'SolidWorks',
    categories: ['Software'],
    icon: 'cube',
    levelLabel: '3D CAD Modeling',
    segments: 4,
    summary: 'Parametric 3D part modeling, multi-part mechanical assemblies, and design visualization.',
  },
  {
    id: 'ms-excel',
    name: 'MS Excel',
    categories: ['Software'],
    icon: 'grid',
    levelLabel: 'Data & Analysis',
    segments: 4,
    summary: 'Engineering calculations, parametric tables, experimental data organization, and charting.',
  },
  {
    id: 'communication-skills',
    name: 'Communication Skills',
    categories: ['Co-Curricular'],
    icon: 'signal',
    levelLabel: 'Team Collaboration',
    segments: 4,
    summary: 'Clear technical documentation, project presentations, and cross-team coordination.',
  },
  {
    id: 'managing-skills',
    name: 'Managing Skills',
    categories: ['Co-Curricular'],
    icon: 'workflow',
    levelLabel: 'Project Execution',
    segments: 4,
    summary: 'Task planning, academic team scheduling, resource coordination, and milestone tracking.',
  },
];

export const EDUCATION_TIMELINE = [
  {
    id: 'btech',
    degree: 'Bachelor of Technology (B.Tech) — Mechanical Engineering',
    institution: 'Mohan Babu University, Tirupati, Andhra Pradesh, India',
    period: '2023 – 2027 (Expected)',
    status: 'Currently Pursuing',
    highlights: [
      'Core coursework in Mechanical Design, Manufacturing Technology, Engineering Drawing, Material Science, and Automobile Engineering.',
      'Hands-on academic projects in agricultural mechanization and nano-coated biocomposites for prosthetic applications.',
    ],
  },
  {
    id: 'intermediate',
    degree: 'Intermediate Education',
    institution: 'Narayana Junior College, Arvind Nagar, Nellore, Andhra Pradesh',
    period: '2021 – 2023',
    status: 'Completed',
    highlights: [
      'Built strong analytical foundations in Mathematics, Physics, and Chemistry.',
    ],
  },
  {
    id: 'highschool',
    degree: 'High School Education',
    institution: 'Rathnam High School, Lakshmipuram, Nellore, Andhra Pradesh',
    period: 'Batch of 2020 (Passed Out)',
    status: 'Completed',
    highlights: [
      'Completed secondary schooling with early interest in mechanical systems and practical problem solving.',
    ],
  },
];

export const CERTIFICATIONS_PLACEHOLDERS = [
  {
    id: 'cert-cad',
    slot: 'Slot 01 // Certification Ready',
    title: 'CAD & Mechanical Design Certification',
    issuer: 'Pending Upload — Verified Credential',
    status: 'In Progress / Upcoming',
    note: 'Dedicated slot reserved for verified SolidWorks, AutoCAD, or mechanical design certifications upon completion.',
  },
  {
    id: 'intern-core',
    slot: 'Slot 02 // Industrial Training',
    title: 'Core Mechanical / Manufacturing Internship',
    issuer: 'Open for Summer 2026 / Pre-Final Year Opportunities',
    status: 'Seeking Internship',
    note: 'Available for hands-on industrial training in mechanical design, automotive systems, or manufacturing engineering.',
  },
];

export const ACHIEVEMENTS_PLACEHOLDERS = [
  {
    id: 'ach-01',
    slot: 'Record 01 // Engineering Milestone',
    title: 'Academic Project & Innovation Showcase',
    detail: 'Editable slot reserved for upcoming technical symposiums, design competitions, and university project recognitions.',
    tag: 'Upcoming Entry',
  },
  {
    id: 'ach-02',
    slot: 'Record 02 // Research & Design',
    title: 'Technical Competition / Publication Slot',
    detail: 'Reserved for verified conference presentations, CAD challenges, or materials research milestones.',
    tag: 'Editable Slot',
  },
  {
    id: 'ach-03',
    slot: 'Record 03 // Co-Curricular Leadership',
    title: 'Student Engineering Activity & Leadership',
    detail: 'Reserved for verified workshop participation, team leadership roles, and campus engineering events.',
    tag: 'Editable Slot',
  },
];
