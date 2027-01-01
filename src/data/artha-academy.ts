export interface AcademyProgram {
  id: string;
  title: string;
  shortTitle: string;
  category: 'technical';
  description: string;
  trainingAreas: string[];
  image: string;
  imageAlt: string;
  icon: 'ac' | 'electrical';
}

export interface AcademyCoreValue {
  title: string;
  description: string;
}

export const ARTHA_ACADEMY_PROFILE = {
  brandName: 'ARTHA ACADEMY',
  displayName: 'Artha Academy',
  parentLabel: 'An Education & Technical Training Initiative of MCS Group of Companies',
  underLabel: 'Under MCS Group of Companies',
  tagline: 'Empowering Knowledge. Building Skills. Creating Futures.',
  contactSubtitle: 'Mathematics & Technical Certificate Courses',
  logoPath: '/images/brand/artha-academy-logo.jpg',
  logoAlt: 'Artha Academy logo — Education & Technical Training Initiative of MCS Group',
  about: {
    heading: 'About Artha Academy',
    paragraphs: [
      'Artha Academy is an education and technical training initiative established under MCS Group of Companies, dedicated to providing quality academic education and practical vocational training.',
      'Our academy aims to support school students in achieving academic excellence while providing aspiring technicians with the technical knowledge, practical experience and professional skills required to build successful careers.',
      'Through our educational programmes and industry-oriented training, we aim to develop knowledgeable, skilled and confident individuals who can contribute positively to society and the workforce.',
    ],
  },
  mission:
    'To provide quality education and practical technical training, helping students and aspiring technicians develop their knowledge, skills and career opportunities through effective teaching and industry-oriented learning.',
  vision:
    'To become a recognised education and technical training academy in Sri Lanka, developing academically successful students and professionally skilled technicians who contribute to national and international industries.',
  coreValues: [
    {
      title: 'Quality Education',
      description: 'Delivering effective and meaningful learning.',
    },
    {
      title: 'Practical Knowledge',
      description: 'Developing real-world technical capabilities.',
    },
    {
      title: 'Professionalism',
      description: 'Maintaining discipline and responsibility.',
    },
    {
      title: 'Innovation',
      description: 'Encouraging modern learning and technical development.',
    },
    {
      title: 'Career Development',
      description: 'Creating pathways for future employment.',
    },
    {
      title: 'Integrity',
      description: 'Maintaining honesty and trust in education.',
    },
  ] as AcademyCoreValue[],
  mathClasses: {
    title: 'Mathematics Classes',
    subtitle: 'We provide mathematics education for school students from Grade 6 to Grade 11.',
    objective:
      "Our objective is to improve students' mathematical knowledge, confidence and examination performance.",
    grades: [
      { id: 'grade-6', label: 'Grade 6 Mathematics', shortLabel: 'Grade 6', level: 'Junior Secondary' },
      { id: 'grade-7', label: 'Grade 7 Mathematics', shortLabel: 'Grade 7', level: 'Junior Secondary' },
      { id: 'grade-8', label: 'Grade 8 Mathematics', shortLabel: 'Grade 8', level: 'Junior Secondary' },
      { id: 'grade-9', label: 'Grade 9 Mathematics', shortLabel: 'Grade 9', level: 'Junior Secondary' },
      { id: 'grade-10', label: 'Grade 10 Mathematics', shortLabel: 'Grade 10', level: 'G.C.E. O/L' },
      { id: 'grade-11', label: 'Grade 11 Mathematics', shortLabel: 'Grade 11', level: 'G.C.E. O/L' },
    ],
    teachingApproach: [
      'Clear explanations of mathematical concepts.',
      'Step-by-step problem-solving techniques.',
      'Regular exercises and assessments.',
      'Past paper discussions and examination preparation.',
      'Individual attention and student development.',
    ],
  },
  technicalCourses: [
    {
      id: 'ac-technician',
      title: 'Air Conditioning (AC) Technician Certificate Course',
      shortTitle: 'AC Technician Certificate',
      category: 'technical',
      description:
        'Practical vocational training designed to develop skilled air conditioning technicians for residential, commercial, and industrial building services.',
      trainingAreas: [
        'Fundamentals of air conditioning.',
        'Electrical and refrigeration basics.',
        'AC installation and piping.',
        'Servicing and maintenance.',
        'Troubleshooting and breakdown repairs.',
        'Practical workshop training.',
      ],
      image: '/images/engineering/hvac.jpg',
      imageAlt: 'Air conditioning installation and practical workshop training',
      icon: 'ac',
    },
    {
      id: 'electrical-technician',
      title: 'Electrical Technician Certificate Course',
      shortTitle: 'Electrical Technician Certificate',
      category: 'technical',
      description:
        'Industry-oriented hands-on electrical training preparing aspiring technicians for safe installation, maintenance, and fault diagnosis.',
      trainingAreas: [
        'Basic electrical principles.',
        'Electrical wiring and installation.',
        'Electrical components and equipment.',
        'Distribution boards and protection systems.',
        'Electrical fault identification.',
        'Practical electrical training and safety.',
      ],
      image: '/images/engineering/electrical.jpg',
      imageAlt: 'Practical electrical training, wiring, and distribution board safety',
      icon: 'electrical',
    },
  ] as AcademyProgram[],
  groupAssociation: {
    intro:
      "Artha Academy operates under MCS Group of Companies, benefiting from the group's engineering and business experience.",
    closingNote:
      'The connection with MCS Engineering and D&G Engineering provides an industry-oriented environment for developing practical technical skills and career opportunities.',
    divisions: [
      {
        name: 'MCS Engineering',
        description: 'MEP engineering, construction and building services.',
        href: '/engineering',
      },
      {
        name: 'D&G Engineering',
        description: 'HVAC system design, installation, testing and commissioning.',
        href: '/dg-engineering',
      },
      {
        name: 'MCS Ceylon Travels',
        description: 'Tourism and senior citizen travel services.',
        href: '/travels',
      },
      {
        name: 'MCS VitaNature',
        description: 'Natural food production and wellness products.',
        href: '/vitanature',
      },
      {
        name: 'Artha Academy',
        description: 'Academic education and technical vocational training.',
        href: '/artha-academy',
      },
    ],
  },
  commitment: {
    heading: 'Our Commitment to Students',
    paragraphs: [
      'At Artha Academy, we believe education should go beyond classroom learning. We focus on building confidence, developing practical abilities and preparing students for future academic and professional challenges.',
      'Our goal is to create a learning environment where every student has the opportunity to grow, develop and succeed.',
    ],
  },
  contact: {
    phoneDisplay: '076 767 0510',
    phoneHref: 'tel:+94767670510',
    whatsappNumber: '+94767670510',
    whatsappDisplay: '076 767 0510',
    address: 'No 108/B, Colombo Road, Polgahawela, Sri Lanka.',
  },
  heroImage: '/images/engineering/electrical.jpg',
  heroImageAlt: 'Practical electrical and technical training at Artha Academy',
} as const;
