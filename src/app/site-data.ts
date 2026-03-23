export type NavItem = {
  label: string;
  path: string;
  children?: NavItem[];
};

export type HeroSlide = {
  title: string;
  accent?: string;
  description: string;
  image: string;
  primaryLabel: string;
  primaryPath: string;
  secondaryLabel?: string;
  secondaryPath?: string;
};

export type FeatureCard = {
  title: string;
  text: string;
  tone: 'yellow' | 'green' | 'orange';
};

export type VideoCard = {
  title: string;
  text: string;
  image: string;
  href: string;
};

export type ServiceCard = {
  title: string;
  text: string;
  tone: 'green' | 'yellow' | 'orange';
  icon: string;
};

export type SpotlightCard = {
  title: string;
  text: string;
  image: string;
  meta?: string;
};

export type PageContent = {
  eyebrow: string;
  title: string;
  intro: string;
  heroImage: string;
  paragraphs: string[];
  cardsTitle?: string;
  cards?: SpotlightCard[];
  highlightsTitle?: string;
  highlights?: string[];
  secondaryTitle?: string;
  secondaryItems?: string[];
  note?: string;
};

export const navigation: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  {
    label: 'Workshops',
    path: '/workshops',
    children: [
      { label: 'Embedded System', path: '/workshops/embedded-system' },
      { label: 'Robotics', path: '/workshops/robotics' },
      { label: 'Drone Designing', path: '/workshops/drone-designing' },
      { label: 'World of IoT', path: '/workshops/world-of-iot' },
      { label: 'Raspberry Pi', path: '/workshops/raspberry-pi' },
      { label: 'Programming', path: '/workshops/programming' },
      { label: 'Software Testing', path: '/workshops/software-testing' },
      { label: 'Image Processing', path: '/workshops/image-processing' }
    ]
  },
  {
    label: 'Internships',
    path: '/internships',
    children: [
      { label: 'Arduino / PIC / ARM / Pi', path: '/internships/arduino-pic-arm-pi' },
      { label: 'IoT and Applications', path: '/internships/iot-and-applications' },
      { label: 'Android Development', path: '/internships/android-development' },
      { label: 'Basics of Java / C# / ASP.NET', path: '/internships/java-csharp-aspnet' },
      { label: 'Basics of PHP / Python', path: '/internships/php-python' },
      { label: 'Software Testing', path: '/internships/software-testing' },
      { label: 'Image Processing', path: '/internships/image-processing' }
    ]
  },
  {
    label: 'Academic Projects',
    path: '/academic-projects',
    children: [
      { label: 'College Projects', path: '/academic-projects/college-projects' },
      { label: 'School Projects', path: '/academic-projects/school-projects' }
    ]
  },
  { label: 'Certified Courses', path: '/certified-courses' },
  { label: 'Contact', path: '/contact' }
];

export const slides: HeroSlide[] = [
  {
    title: 'Welcome To',
    accent: 'Icraf Technologies',
    description:
      'An initiative of ICRAF INNOVATIONS PRIVATE LIMITED, serving aspirants through flexible learning arrangements, practical training, and experimental education opportunities.',
    image: 'assets/slider/s01.jpg',
    primaryLabel: 'Read About Us',
    primaryPath: '/about',
    secondaryLabel: 'Contact Us',
    secondaryPath: '/contact'
  },
  {
    title: 'Unlock Your',
    accent: 'True Potential',
    description:
      'Through our variety of courses, internships, projects, and live field training, we nourish young aspirants to build the future with confidence.',
    image: 'assets/slider/07.jpg',
    primaryLabel: 'Explore Workshops',
    primaryPath: '/workshops',
    secondaryLabel: 'View Internships',
    secondaryPath: '/internships'
  },
  {
    title: 'Innovative Creations For',
    accent: 'Future Technologies',
    description:
      'Explore workshops, internships, academic projects, certified courses, and contact details through a practical learning platform built for future technologies.',
    image: 'assets/slider/slide-3.jpg',
    primaryLabel: 'Browse Projects',
    primaryPath: '/academic-projects',
    secondaryLabel: 'Certified Courses',
    secondaryPath: '/certified-courses'
  },
  {
    title: 'We Train You Learn Together',
    accent: 'We Build the Future',
    description:
      'Practical learning, shared growth, and future-focused technology training designed to help students build confidence and real-world skills.',
    image: 'assets/slider/slide-5.jpg',
    primaryLabel: 'Contact Us',
    primaryPath: '/contact',
    secondaryLabel: 'Explore Courses',
    secondaryPath: '/certified-courses'
  }
];

export const introCards: FeatureCard[] = [
  { title: 'On Campus Workshop', text: 'Learn in your own atmosphere', tone: 'yellow' },
  { title: 'Off Campus Workshop', text: 'Get trained in the live field', tone: 'green' },
  { title: 'School Programs', text: 'Get stepped into technology', tone: 'orange' }
];

export const highlights = [
  'Experienced faculties with live-field exposure',
  'Unique candidate IDs for certification authenticity',
  'Flexible packages across workshops, internships, and projects',
  'More than 30 practical programs across electronics, software, robotics, and project domains',
  'Hands-on training designed for school students, graduates, and working learners'
];

export const activities = [
  'On Campus Workshops',
  'Off Campus Workshops',
  'Academic Projects',
  'Certified Courses',
  'Internships',
  'School Programs'
];

export const services: ServiceCard[] = [
  {
    title: 'On Campus Workshops',
    tone: 'green',
    icon: 'OC',
    text:
      'Our interactive on-campus hands-on training in Robotics, Embedded System, Drone Designing, Programming, Image Processing, IoT, and Software Testing helps students gain practical knowledge beyond the curriculum.'
  },
  {
    title: 'Off Campus Workshop',
    tone: 'yellow',
    icon: 'OF',
    text:
      'Through our off-campus workshop programs we provide flexible learning methods in different technology fields, giving participants the opportunity to work with hardware and software entities and learn current industry trends.'
  },
  {
    title: 'Academic Projects',
    tone: 'orange',
    icon: 'AP',
    text:
      'We assist you to realize your innovative ideas for future technologies by giving proper guidance and making opportunities to explore possibilities and implement projects in a more attractive and realistic way.'
  },
  {
    title: 'Certified Courses',
    tone: 'orange',
    icon: 'CC',
    text:
      'Get trained with job-oriented courses to make yourself ready to compete in the field and earn knowledge beyond the curriculum. These programs are designed to recharge and strengthen your knowledge bank.'
  },
  {
    title: 'Internships',
    tone: 'green',
    icon: 'IN',
    text:
      'We provide academic-related internships for students during their curriculum period, helping them become more focused in their fields of study and aware of live-field requirements.'
  },
  {
    title: 'School Programs',
    tone: 'yellow',
    icon: 'SP',
    text:
      'Our interactive school programs, filled with fun and knowledge, help young minds channelize their interest into technology and get focused on a successful career in their area of interest.'
  },
  {
    title: 'Electronics Services',
    tone: 'green',
    icon: 'ES',
    text:
      'We also support electronics-oriented services including GPS tracking, home security, home automation, board designing and development, and CCTV installation and maintenance.'
  },
  {
    title: 'Software Services',
    tone: 'orange',
    icon: 'SS',
    text:
      'Software services include website designing, graphics designing, web application development, and billing software development and support.'
  }
];

export const videos: VideoCard[] = [
  {
    title: 'Arduino Based Surveillance Robo',
    text: 'Wireless monitoring, poisonous gas detection, crack detection, and obstacle clearance for hard-to-reach zones.',
    image: 'assets/work/sooooo.jpg',
    href: 'https://www.youtube.com/watch?v=iaBAu6UdVr8'
  },
  {
    title: 'Agri Robot using Raspberry Pi & IoT',
    text: 'A practical agricultural field robot designed to monitor, preserve, and transmit live updates to a control room.',
    image: 'assets/work/20180316_160229.jpg',
    href: 'https://www.youtube.com/watch?v=Gkb94-8JZ1o'
  },
  {
    title: 'Voice Controlled Lift Demo',
    text: 'A blind-assistance concept with floor sensing and auto power backup, presented as part of Icraf Technologies project work.',
    image: 'assets/slider/slide-4.jpg',
    href: 'https://www.youtube.com/watch?v=gDaoDzdJjLs'
  }
];

export const galleryImages = [
  'assets/gallery/1.jpg',
  'assets/gallery/2.jpg',
  'assets/gallery/3.jpg',
  'assets/gallery/4.jpg',
  'assets/gallery/5.jpg',
  'assets/gallery/6.jpg',
  'assets/gallery/7.jpg',
  'assets/gallery/8.jpg'
];

export const studyFields = [
  'Electronics & Robotics',
  'Software Development',
  'Web Design & Development',
  'Mechatronics'
];

export const quickLinks = [
  { label: 'Home', path: '/' },
  { label: 'Workshops', path: '/workshops' },
  { label: 'Internships', path: '/internships' },
  { label: 'Academic Projects', path: '/academic-projects' },
  { label: 'Certified Courses', path: '/certified-courses' }
];

export const pageContentByPath: Record<string, PageContent> = {
  '/about': {
    eyebrow: 'About Us',
    title: 'Welcome to Icraf Technologies',
    intro:
      'In the ever-growing competitive field of technology, technical skill acquisition beyond curriculum is a necessity for every individual to step in confidently.',
    heroImage: 'assets/slider/slide-5.jpg',
    paragraphs: [
      'Icraf Technologies, an initiative of Icraf Innovations Private Limited, serves aspirants through flexible learning arrangements and experimental education opportunities developed in response to labour market needs.',
      'Its training packages help students unlock their potential across electronics, robotics, image processing, communication, programming, testing, networking, and mechatronics.',
      'With more than 30 programs across workshops, internships, academic projects, and certified courses, the institute supports high school students, degree pass-outs, and learners preparing for real project environments.'
    ],
    cardsTitle: 'Our Foundation',
    cards: [
      {
        title: 'Our Mission',
        text: 'To inspire young people to unlock their true potential and explore the world of science, technology, and engineering.',
        image: 'assets/slider/s01.jpg'
      },
      {
        title: 'Our Motivation',
        text: 'To help students face major challenges through practical training, better thinking, and the confidence to pursue the future.',
        image: 'assets/slider/slide-3.jpg'
      },
      {
        title: 'Our Values',
        text: 'To build soft skills, technical competence, and lifelong learning habits that support successful careers.',
        image: 'assets/slider/07.jpg'
      }
    ],
    highlightsTitle: 'Highlights',
    highlights: [
      'Experienced faculties working in live fields',
      'Unique candidate ID for certificate genuinity and authenticity',
      'Flexible learning arrangements with hands-on delivery'
    ],
    secondaryTitle: 'Why Choose Icraf Technologies',
    secondaryItems: [
      'Flexible learning arrangements for different learner levels',
      'Experimental education opportunities shaped by labour market needs',
      'Technical workshops and training programs that improve student engagement',
      'Guided support across workshops, internships, projects, and certified courses'
    ]
  },
  '/workshops': {
    eyebrow: 'Workshop Programs',
    title: 'Workshops',
    intro:
      'Icraf workshops are short, practical programs delivered in on-campus and off-campus formats across core technology domains.',
    heroImage: 'assets/slider/s01.jpg',
    paragraphs: [
      'Workshop pages are organized around focused technical tracks so students can move quickly from interest to a hands-on session.',
      'Each topic has its own dedicated subpage so visitors can explore the available workshop branches clearly.'
    ],
    cardsTitle: 'Workshop Categories',
    cards: [
      { title: 'Embedded System', text: 'Microcontrollers, embedded C, controller programming, and device interfacing.', image: 'assets/gallery/1.jpg' },
      { title: 'Robotics', text: 'Mechanical movement, automation logic, controllers, and sensing systems.', image: 'assets/gallery/2.jpg' },
      { title: 'Drone Designing', text: 'Flight basics, control systems, design exposure, and practical assembly concepts.', image: 'assets/gallery/3.jpg' },
      { title: 'World of IoT', text: 'Connected systems, sensors, cloud-linked applications, and field-ready concepts.', image: 'assets/gallery/4.jpg' },
      { title: 'Raspberry Pi', text: 'Single-board computing, Linux-based workflows, and application prototyping.', image: 'assets/gallery/5.jpg' },
      { title: 'Programming', text: 'Programming fundamentals, logic building, and application-oriented coding practice.', image: 'assets/gallery/6.jpg' },
      { title: 'Software Testing', text: 'Testing life cycle, quality assurance concepts, and validation workflows.', image: 'assets/gallery/7.jpg' },
      { title: 'Image Processing', text: 'Image analysis fundamentals, practical tools, and vision-oriented applications.', image: 'assets/gallery/8.jpg' }
    ],
    highlightsTitle: 'Why These Workshops',
    highlights: [
      'Short-duration, practical workshop delivery',
      'Suitable for on-campus and off-campus sessions',
      'Strong alignment with project and internship preparation'
    ],
    secondaryTitle: 'Popular Workshop Domains',
    secondaryItems: [
      'Embedded Systems',
      'Robotics',
      'World of IoT',
      'Drone Designing',
      'Raspberry Pi and Python',
      'Programming in C, Python, Java, and ASP.NET',
      'Software Testing',
      'Image Processing using MATLAB or Python'
    ]
  },
  '/workshops/embedded-system': {
    eyebrow: 'Workshop',
    title: 'Embedded System',
    intro:
      'The original Embedded System workshop introduced students to controller-level programming and practical device control using embedded platforms.',
    heroImage: 'assets/gallery/1.jpg',
    paragraphs: [
      'This program is grouped under electronics and focuses on helping students learn to develop programs on their own in embedded C and controller-based environments.',
      'It was presented as a workshop that built practical knowledge in embedded systems and encouraged learners to attempt academic projects independently.'
    ],
    cardsTitle: 'Workshop Domains',
    cards: [
      { title: 'Arduino', text: 'Entry-level controller programming with hands-on experiments.', image: 'assets/work/sooooo.jpg', meta: 'On Campus / Off Campus' },
      { title: 'AVR & Embedded C', text: 'Programming fundamentals with device-level control concepts.', image: 'assets/slider/slide-4.jpg', meta: '10 Hrs' },
      { title: 'PIC & Embedded C', text: 'Controller architecture, interfacing, and embedded application logic.', image: 'assets/slider/slide-5.jpg', meta: '10 Hrs' },
      { title: '8051 & C', text: 'Classic microcontroller exposure for logic building and control practice.', image: 'assets/gallery/2.jpg', meta: '10 Hrs' }
    ],
    highlightsTitle: 'Highlights',
    highlights: [
      'Duration: 10 Hours',
      'Training batch size: 25 students minimum',
      'Programming language used: Embedded C / Python',
      'Microcontroller used: ATMega32A / ARM / PIC',
      'Software used: Atmel Studio / Keil MDK / Arduino IDE / MPLAB'
    ],
    secondaryTitle: 'Components and Benefits',
    secondaryItems: [
      'Arduino / PIC / ARM / 8051 boards and programming cables',
      'Sensors including MQ02, IR, LDR, and sound sensor',
      'LCD16x2, keypad, DC motor, L293D driver, and breadboards',
      'Individual certification with unique ID',
      'Practical exposure to embedded system design and device control'
    ],
    note: 'For further clarifications and current workshop availability, please contact the enquiry section.'
  },
  '/workshops/robotics': {
    eyebrow: 'Workshop',
    title: 'Robotics',
    intro:
      'The Robotics workshop focuses on practical robotic system building, control logic, and exposure to real components used in motion-based projects.',
    heroImage: 'assets/gallery/2.jpg',
    paragraphs: [
      'This track was positioned for students who wanted to understand how mechanical systems, controllers, drivers, and sensors come together in working robots.',
      'This page keeps that practical, project-driven feel while giving the robotics branch its own dedicated route.'
    ],
    cardsTitle: 'Workshop Focus Areas',
    cards: [
      { title: 'Basic Robotics', text: 'Robot construction fundamentals, mobility, and embedded control.', image: 'assets/work/sooooo.jpg', meta: 'Hands-on' },
      { title: 'Sensor Integration', text: 'Obstacle, light, and environment sensing for autonomous behavior.', image: 'assets/gallery/3.jpg', meta: 'Field Oriented' },
      { title: 'Motor Control', text: 'Driver stages, power distribution, and robot movement logic.', image: 'assets/gallery/4.jpg', meta: 'Live Demo' },
      { title: 'Project Prototyping', text: 'Build-ready exposure for academic and demo robotics concepts.', image: 'assets/slider/slide-3.jpg', meta: 'Workshop Format' }
    ],
    highlightsTitle: 'Highlights',
    highlights: [
      'Practical robotics training with live components',
      'Useful for academic demos and prototype development',
      'Hands-on learning with controller and sensor integration'
    ],
    secondaryTitle: 'Benefits',
    secondaryItems: [
      'Understand how robots are designed and controlled',
      'Learn to interface sensors and actuators in a guided setup',
      'Build confidence for robotics-oriented academic projects'
    ]
  },
  '/workshops/drone-designing': {
    eyebrow: 'Workshop',
    title: 'Drone Designing',
    intro:
      'Drone Designing was offered as a practical exposure track for learners interested in flight-oriented systems, controls, and assembly concepts.',
    heroImage: 'assets/gallery/3.jpg',
    paragraphs: [
      'This workshop sits alongside robotics and embedded systems as a future-facing technology program.',
      'It provides a clear path for students exploring aerial design concepts and component-level understanding.'
    ],
    cardsTitle: 'Workshop Focus Areas',
    cards: [
      { title: 'Flight Basics', text: 'Introduction to aerial balance, thrust, and stability concepts.', image: 'assets/slider/07.jpg', meta: 'Hands-on Concepts' },
      { title: 'Frame & Assembly', text: 'Core structural components and practical build awareness.', image: 'assets/gallery/5.jpg', meta: 'Design Oriented' },
      { title: 'Controller Integration', text: 'Understanding controllers, ESCs, and system response.', image: 'assets/gallery/6.jpg', meta: 'System Level' },
      { title: 'Project Readiness', text: 'Useful exposure for teams planning drone-themed projects.', image: 'assets/gallery/7.jpg', meta: 'Student Friendly' }
    ],
    highlightsTitle: 'Highlights',
    highlights: [
      'Future-technology workshop branch from Icraf Technologies',
      'Good fit for students interested in controls and robotics crossover',
      'Supports project exploration and prototype understanding'
    ],
    secondaryTitle: 'Benefits',
    secondaryItems: [
      'Understand the building blocks behind drone design',
      'Gain confidence with control and integration concepts',
      'Prepare for higher-level project work in unmanned systems'
    ]
  },
  '/workshops/world-of-iot': {
    eyebrow: 'Workshop',
    title: 'World of IoT',
    intro:
      'The World of IoT workshop reflects Icraf Technologies emphasis on connected devices, sensors, and application-focused learning.',
    heroImage: 'assets/gallery/4.jpg',
    paragraphs: [
      'This program sat at the intersection of electronics, communication, and practical deployment ideas.',
      'IoT is used as both a workshop and internship theme, showing how important connected systems are to the training lineup.'
    ],
    cardsTitle: 'Workshop Focus Areas',
    cards: [
      { title: 'Sensor Networks', text: 'Collecting, reading, and reacting to field data.', image: 'assets/gallery/4.jpg', meta: 'Connected Devices' },
      { title: 'Controller to Cloud Flow', text: 'Understanding how devices communicate with remote systems.', image: 'assets/work/20180316_160229.jpg', meta: 'Application Driven' },
      { title: 'IoT Prototypes', text: 'Build-ready examples for monitoring and automation.', image: 'assets/slider/slide-5.jpg', meta: 'Practical Exposure' },
      { title: 'Deployment Mindset', text: 'Useful for academic and demo-level IoT implementations.', image: 'assets/gallery/8.jpg', meta: 'Real World Context' }
    ],
    highlightsTitle: 'Highlights',
    highlights: [
      'Connected-systems learning with practical orientation',
      'Strong alignment with agricultural and automation concepts',
      'Useful bridge between workshops, internships, and projects'
    ],
    secondaryTitle: 'Benefits',
    secondaryItems: [
      'Understand how sensors, controllers, and communication layers connect',
      'Prepare for IoT-themed academic projects and internships',
      'Gain exposure to application-oriented implementation thinking'
    ]
  },
  '/workshops/raspberry-pi': {
    eyebrow: 'Workshop',
    title: 'Raspberry Pi',
    intro:
      'The Raspberry Pi workshop is part of the future-technology lineup, aimed at practical computing, prototyping, and real-world applications.',
    heroImage: 'assets/gallery/5.jpg',
    paragraphs: [
      'This track helped students move beyond theory into small-system computing, control, and application building.',
      'It also connects strongly with IoT, Python, and academic project work across Icraf Technologies.'
    ],
    cardsTitle: 'Workshop Focus Areas',
    cards: [
      { title: 'Board Fundamentals', text: 'Getting started with Raspberry Pi hardware and workflows.', image: 'assets/gallery/5.jpg', meta: 'Practical Start' },
      { title: 'Python-Based Tasks', text: 'Programming and automation with accessible project tools.', image: 'assets/gallery/6.jpg', meta: 'Coding Friendly' },
      { title: 'IoT Applications', text: 'Using Pi systems in monitoring and control ideas.', image: 'assets/work/20180316_160229.jpg', meta: 'Connected Systems' },
      { title: 'Prototype Building', text: 'Strong fit for demonstrations and student project teams.', image: 'assets/slider/slide-4.jpg', meta: 'Application Oriented' }
    ],
    highlightsTitle: 'Highlights',
    highlights: [
      'Single-board computing introduced through guided practice',
      'Useful for Python, IoT, and project development pathways',
      'Supports practical experimentation over theory-heavy delivery'
    ],
    secondaryTitle: 'Benefits',
    secondaryItems: [
      'Build confidence using Raspberry Pi in real applications',
      'Learn how software and hardware meet in small system design',
      'Prepare for practical academic and innovation projects'
    ]
  },
  '/workshops/programming': {
    eyebrow: 'Workshop',
    title: 'Programming',
    intro:
      'Programming is presented as a workshop stream focused on practical logic-building and hands-on coding foundations.',
    heroImage: 'assets/gallery/6.jpg',
    paragraphs: [
      'The Icraf approach positioned programming as a skill that should directly support projects, internships, and future technical specialization.',
      'This page keeps that direction by framing programming as an applied learning path rather than a purely theoretical subject.'
    ],
    cardsTitle: 'Workshop Focus Areas',
    cards: [
      { title: 'Logic Building', text: 'Foundations for structured problem solving and clean coding habits.', image: 'assets/gallery/6.jpg', meta: 'Core Skill' },
      { title: 'Language Exposure', text: 'Programming concepts that support web, software, and automation tracks.', image: 'assets/gallery/7.jpg', meta: 'Multi-domain' },
      { title: 'Applied Practice', text: 'Useful for beginners preparing for internships and project work.', image: 'assets/gallery/8.jpg', meta: 'Student Friendly' },
      { title: 'Career Readiness', text: 'A strong base for moving into higher-level software programs.', image: 'assets/slider/slide-3.jpg', meta: 'Future Ready' }
    ],
    highlightsTitle: 'Highlights',
    highlights: [
      'Practical programming orientation instead of theory-only delivery',
      'Supports software, web, automation, and embedded pathways',
      'Helpful for students moving into projects and internships'
    ],
    secondaryTitle: 'Benefits',
    secondaryItems: [
      'Strengthen coding confidence and logical thinking',
      'Build a base for software and web development programs',
      'Improve readiness for higher-level technical training'
    ]
  },
  '/workshops/software-testing': {
    eyebrow: 'Workshop',
    title: 'Software Testing',
    intro:
      'Software Testing was one of the original workshop branches, aimed at helping students understand quality, validation, and structured verification workflows.',
    heroImage: 'assets/gallery/7.jpg',
    paragraphs: [
      'This line of training broadened the Icraf offering beyond hardware and embedded systems into software quality processes.',
      'This route gives that branch a proper page with the same practical emphasis carried across the site.'
    ],
    cardsTitle: 'Workshop Focus Areas',
    cards: [
      { title: 'Testing Basics', text: 'Introduction to validation thinking and testing responsibility.', image: 'assets/gallery/7.jpg', meta: 'Foundation' },
      { title: 'Manual QA Flow', text: 'Practical understanding of test cases, checks, and reporting.', image: 'assets/gallery/8.jpg', meta: 'Hands-on' },
      { title: 'Quality Mindset', text: 'A strong support skill for software and web-oriented students.', image: 'assets/slider/slide-5.jpg', meta: 'Career Useful' },
      { title: 'Project Support', text: 'Testing knowledge that improves project delivery quality.', image: 'assets/slider/slide-4.jpg', meta: 'Applied Value' }
    ],
    highlightsTitle: 'Highlights',
    highlights: [
      'Quality-focused workshop track from Icraf Technologies',
      'Supports software development and web development learners',
      'Useful for students interested in QA and validation roles'
    ],
    secondaryTitle: 'Benefits',
    secondaryItems: [
      'Learn structured testing flow and QA basics',
      'Improve project quality through validation thinking',
      'Prepare for software testing internships and entry-level roles'
    ]
  },
  '/workshops/image-processing': {
    eyebrow: 'Workshop',
    title: 'Image Processing',
    intro:
      'Image Processing was presented as a practical technology workshop branch that connected software tools, visual data, and application-level problem solving.',
    heroImage: 'assets/gallery/8.jpg',
    paragraphs: [
      'This topic sits alongside robotics, programming, and embedded systems as part of the wider applied-tech portfolio.',
      'The page keeps that focus for students exploring vision-based systems and analysis concepts.'
    ],
    cardsTitle: 'Workshop Focus Areas',
    cards: [
      { title: 'Visual Data Basics', text: 'Foundations for working with digital images and analysis tasks.', image: 'assets/gallery/8.jpg', meta: 'Core Concepts' },
      { title: 'Tool Exposure', text: 'Practical orientation to image processing workflows.', image: 'assets/gallery/3.jpg', meta: 'Hands-on' },
      { title: 'Application Thinking', text: 'Useful for automation, biomedical, and smart-system ideas.', image: 'assets/gallery/4.jpg', meta: 'Project Driven' },
      { title: 'Project Support', text: 'A strong base for image-based academic project work.', image: 'assets/gallery/5.jpg', meta: 'Student Ready' }
    ],
    highlightsTitle: 'Highlights',
    highlights: [
      'Vision-oriented workshop branch from Icraf Technologies',
      'Practical support for image-based project ideas',
      'Connects well with automation, robotics, and software paths'
    ],
    secondaryTitle: 'Benefits',
    secondaryItems: [
      'Understand the basics of image-based problem solving',
      'Explore real use cases in analysis and automation',
      'Prepare for advanced project and internship work'
    ]
  },
  '/internships': {
    eyebrow: 'Internship Programs',
    title: 'Internships',
    intro:
      'Icraf internships are deeper hands-on programs that help students move from guided training into applied technical work.',
    heroImage: 'assets/slider/07.jpg',
    paragraphs: [
      'These programs covered embedded systems, IoT, Android, programming, testing, and image-based domains.',
      'Each internship branch has its own page so visitors can browse the complete structure directly.'
    ],
    cardsTitle: 'Internship Tracks',
    cards: [
      { title: 'Arduino / PIC / ARM / Pi', text: 'Embedded system internship with controller-focused practical work.', image: 'assets/gallery/1.jpg' },
      { title: 'IoT and Applications', text: 'Connected devices, implementation thinking, and application workflows.', image: 'assets/gallery/4.jpg' },
      { title: 'Android Development', text: 'Mobile app foundations and application-building practice.', image: 'assets/gallery/6.jpg' },
      { title: 'Basics of Java / C# / ASP.NET', text: 'Programming fundamentals for software-oriented learners.', image: 'assets/gallery/7.jpg' },
      { title: 'Basics of PHP / Python', text: 'Scripting and web-oriented foundations with practical direction.', image: 'assets/gallery/8.jpg' },
      { title: 'Software Testing', text: 'Quality-focused internship exposure for software validation paths.', image: 'assets/slider/slide-5.jpg' },
      { title: 'Image Processing', text: 'Image-based system exposure for project and research readiness.', image: 'assets/slider/slide-4.jpg' }
    ],
    highlightsTitle: 'Why These Internships',
    highlights: [
      'Hands-on sessions rather than theory-only orientation',
      'Strong link to academic projects and future specialization',
      'Designed to improve practical competency in specific domains'
    ],
    secondaryTitle: 'Internship Structure',
    secondaryItems: [
      'Available as one-week, two-week, and three-week formats',
      'Designed for students during their curriculum period',
      'Covers embedded systems, IoT, software, testing, and image-based domains',
      'Helps learners understand requirements of live working fields'
    ]
  },
  '/internships/arduino-pic-arm-pi': {
    eyebrow: 'Internship',
    title: 'Arduino / PIC / ARM / Pi',
    intro:
      'This internship program gave students the opportunity to learn about microcontrollers and their working in depth, helping redefine practical knowledge in embedded systems.',
    heroImage: 'assets/work/sooooo.jpg',
    paragraphs: [
      'This track is framed as an electronics internship focused on controller families and real implementation learning.',
      'It was designed to help students develop integrated systems and move more confidently into self-driven academic work.'
    ],
    cardsTitle: 'Program Domains',
    cards: [
      { title: 'Arduino', text: 'Controller basics and project-friendly prototyping.', image: 'assets/work/sooooo.jpg', meta: 'Off Campus' },
      { title: 'Raspberry Pi', text: 'Single-board computing with practical application support.', image: 'assets/work/20180316_160229.jpg', meta: 'Off Campus' },
      { title: 'PIC', text: 'Controller-focused learning for embedded implementation.', image: 'assets/gallery/1.jpg', meta: 'Off Campus' },
      { title: 'ARM', text: 'Deeper controller exposure for advanced embedded workflows.', image: 'assets/gallery/2.jpg', meta: 'Off Campus' }
    ],
    highlightsTitle: 'Highlights',
    highlights: [
      'Duration: 10 Hrs / 20 Hrs',
      'Programming language: Embedded C / Python',
      'Development environment: Arduino IDE / Atmel Studio',
      'Controllers used: Atmega / Raspberry Pi / PIC / ARM',
      'Session type: Hands-on training'
    ],
    secondaryTitle: 'Benefits',
    secondaryItems: [
      'Individual certification with unique ID',
      'Knowledge about basic embedded system designing',
      'Learn to develop integrated systems',
      'Promotes you to do academic projects on your own'
    ],
    note: 'For further clarifications and current availability status, please contact the enquiry section.'
  },
  '/internships/iot-and-applications': {
    eyebrow: 'Internship',
    title: 'IoT and Applications',
    intro:
      'The IoT and Applications internship extended the workshop-level IoT exposure into a more implementation-focused practical program.',
    heroImage: 'assets/work/20180316_160229.jpg',
    paragraphs: [
      'This route reflects the Icraf Technologies emphasis on connected devices, application building, and practical system thinking.',
      'It fits students who want to move from idea-level IoT exposure into a more structured internship track.'
    ],
    cardsTitle: 'Program Focus',
    cards: [
      { title: 'Sensors and Data', text: 'Field data capture and device-side decision making.', image: 'assets/work/20180316_160229.jpg', meta: 'Hands-on' },
      { title: 'Controllers and Interfaces', text: 'Practical device integration for smart applications.', image: 'assets/gallery/4.jpg', meta: 'Application Driven' },
      { title: 'Connected Workflows', text: 'Communication and remote monitoring concepts.', image: 'assets/gallery/5.jpg', meta: 'IoT Stack' },
      { title: 'Prototype Implementation', text: 'Strong preparation for project-based IoT work.', image: 'assets/gallery/6.jpg', meta: 'Practical' }
    ],
    highlightsTitle: 'Highlights',
    highlights: [
      'Internship path for applied IoT implementation',
      'Useful for automation, monitoring, and smart-system ideas',
      'Connects strongly with Raspberry Pi and project work'
    ],
    secondaryTitle: 'Benefits',
    secondaryItems: [
      'Move from concept-level IoT learning into guided implementation',
      'Improve readiness for smart-system academic projects',
      'Build confidence around connected applications'
    ]
  },
  '/internships/android-development': {
    eyebrow: 'Internship',
    title: 'Android Development',
    intro:
      'Android Development is an internship branch for students interested in mobile application building and software-oriented practical work.',
    heroImage: 'assets/gallery/6.jpg',
    paragraphs: [
      'This program broadened the Icraf portfolio beyond hardware and controller tracks, making space for software and app-focused learners.',
      'The page presents that path with an applied, student-friendly summary.'
    ],
    cardsTitle: 'Program Focus',
    cards: [
      { title: 'App Foundations', text: 'Understanding mobile interfaces and application flow.', image: 'assets/gallery/6.jpg', meta: 'Beginner Friendly' },
      { title: 'Programming Logic', text: 'Strengthening coding practice for app features and screens.', image: 'assets/gallery/7.jpg', meta: 'Software Track' },
      { title: 'Practical Builds', text: 'A more applied route into software creation for students.', image: 'assets/gallery/8.jpg', meta: 'Hands-on' },
      { title: 'Career Direction', text: 'Useful exposure for future mobile and software learning.', image: 'assets/slider/slide-5.jpg', meta: 'Growth Path' }
    ],
    highlightsTitle: 'Highlights',
    highlights: [
      'Mobile-app-oriented internship branch from Icraf Technologies',
      'Supports software skill growth through practical exposure',
      'Useful for students shifting toward application development'
    ],
    secondaryTitle: 'Benefits',
    secondaryItems: [
      'Understand how Android application workflows are structured',
      'Build confidence in software-oriented project implementation',
      'Create a stronger base for higher-level development tracks'
    ]
  },
  '/internships/java-csharp-aspnet': {
    eyebrow: 'Internship',
    title: 'Basics of Java / C# / ASP.NET',
    intro:
      'This internship branch focuses on software foundations for students entering structured programming and web-application environments.',
    heroImage: 'assets/gallery/7.jpg',
    paragraphs: [
      'It represented Icraf’s software-development side, supporting learners who wanted more than a short workshop and needed a guided internship-style introduction.',
      'The page keeps that broad-entry positioning for software-focused visitors.'
    ],
    cardsTitle: 'Program Focus',
    cards: [
      { title: 'Java Basics', text: 'Foundational programming concepts for software learning.', image: 'assets/gallery/7.jpg', meta: 'Core Programming' },
      { title: 'C# Basics', text: 'Structured software logic and application-oriented coding.', image: 'assets/gallery/8.jpg', meta: 'Software Track' },
      { title: 'ASP.NET Exposure', text: 'Introductory web-application direction for learners.', image: 'assets/slider/slide-3.jpg', meta: 'Web-Oriented' },
      { title: 'Programming Confidence', text: 'A practical bridge into project and software work.', image: 'assets/slider/slide-4.jpg', meta: 'Foundational' }
    ],
    highlightsTitle: 'Highlights',
    highlights: [
      'Software-entry internship route from Icraf Technologies',
      'Useful for students building structured programming basics',
      'Supports future web and software project pathways'
    ],
    secondaryTitle: 'Benefits',
    secondaryItems: [
      'Strengthen programming fundamentals',
      'Gain introductory exposure to multiple software pathways',
      'Build readiness for projects and advanced courses'
    ]
  },
  '/internships/php-python': {
    eyebrow: 'Internship',
    title: 'Basics of PHP / Python',
    intro:
      'This internship track was aimed at learners who wanted scripting and application-level programming foundations through guided practical exposure.',
    heroImage: 'assets/gallery/8.jpg',
    paragraphs: [
      'PHP and Python are grouped under a single beginner-friendly internship stream, making it easier for students to enter software and web development paths.',
      'The page keeps that broad-entry structure intact.'
    ],
    cardsTitle: 'Program Focus',
    cards: [
      { title: 'Python Basics', text: 'Accessible programming flow for automation and application work.', image: 'assets/gallery/8.jpg', meta: 'Beginner Friendly' },
      { title: 'PHP Basics', text: 'Web-oriented scripting exposure for dynamic application ideas.', image: 'assets/gallery/6.jpg', meta: 'Web Track' },
      { title: 'Logic & Syntax', text: 'Programming habits that strengthen technical confidence.', image: 'assets/gallery/5.jpg', meta: 'Core Learning' },
      { title: 'Project Preparation', text: 'Useful foundation for web and software implementation.', image: 'assets/slider/slide-5.jpg', meta: 'Applied' }
    ],
    highlightsTitle: 'Highlights',
    highlights: [
      'Entry-level internship route for scripting and development',
      'Supports both software and web-oriented learners',
      'Helps students move into stronger project execution'
    ],
    secondaryTitle: 'Benefits',
    secondaryItems: [
      'Learn two practical programming directions in one track',
      'Strengthen coding confidence through guided exposure',
      'Prepare for software, web, and automation work'
    ]
  },
  '/internships/software-testing': {
    eyebrow: 'Internship',
    title: 'Software Testing',
    intro:
      'The Software Testing internship branch focuses on quality assurance awareness, validation flow, and practical software checking habits.',
    heroImage: 'assets/slider/slide-5.jpg',
    paragraphs: [
      'It extended the workshop-level testing exposure into a deeper internship path for software-focused learners.',
      'This route has its own dedicated page within the Icraf Technologies structure.'
    ],
    cardsTitle: 'Program Focus',
    cards: [
      { title: 'QA Foundations', text: 'Understanding the role of testing in software delivery.', image: 'assets/slider/slide-5.jpg', meta: 'Quality Focus' },
      { title: 'Test Flow', text: 'Structured checking, reporting, and validation awareness.', image: 'assets/gallery/7.jpg', meta: 'Process Oriented' },
      { title: 'Project Support', text: 'Useful for student teams working on software builds.', image: 'assets/gallery/6.jpg', meta: 'Practical Value' },
      { title: 'Career Exposure', text: 'A good starting point for QA-oriented growth.', image: 'assets/gallery/4.jpg', meta: 'Software Career' }
    ],
    highlightsTitle: 'Highlights',
    highlights: [
      'Quality assurance internship route from Icraf Technologies',
      'Supports software and web project validation',
      'Useful exposure for entry-level QA interest'
    ],
    secondaryTitle: 'Benefits',
    secondaryItems: [
      'Understand software validation and reporting basics',
      'Improve project reliability through testing awareness',
      'Build a base for software quality roles'
    ]
  },
  '/internships/image-processing': {
    eyebrow: 'Internship',
    title: 'Image Processing',
    intro:
      'The Image Processing internship branch was designed for learners who wanted to take visual-data concepts further through a more applied training format.',
    heroImage: 'assets/slider/slide-4.jpg',
    paragraphs: [
      'It sits naturally beside robotics, IoT, and software pathways because image-based systems often support broader intelligent applications.',
      'The page keeps that multi-domain relevance in view.'
    ],
    cardsTitle: 'Program Focus',
    cards: [
      { title: 'Image Analysis Basics', text: 'A practical introduction to working with digital visual data.', image: 'assets/slider/slide-4.jpg', meta: 'Core Concepts' },
      { title: 'Tool-Oriented Learning', text: 'Hands-on exposure to implementation-focused workflows.', image: 'assets/gallery/8.jpg', meta: 'Applied' },
      { title: 'Project Relevance', text: 'Useful for biomedical, automation, and research ideas.', image: 'assets/gallery/3.jpg', meta: 'Cross-domain' },
      { title: 'Growth Path', text: 'A solid entry into advanced visual computing interests.', image: 'assets/gallery/2.jpg', meta: 'Future Ready' }
    ],
    highlightsTitle: 'Highlights',
    highlights: [
      'Image-based internship route from Icraf Technologies',
      'Supports project work across multiple technical domains',
      'Good fit for students interested in applied visual systems'
    ],
    secondaryTitle: 'Benefits',
    secondaryItems: [
      'Move beyond theory into practical visual-data understanding',
      'Strengthen project readiness in image-based domains',
      'Create a path toward advanced image and vision work'
    ]
  },
  '/academic-projects': {
    eyebrow: 'Academic Projects',
    title: 'Academic Projects',
    intro:
      'Icraf positioned academic projects as a practical support stream for students who wanted help turning ideas into structured, buildable outcomes.',
    heroImage: 'assets/slider/slide-3.jpg',
    paragraphs: [
      'This area is divided into college and school project pages, each with its own emphasis and accessible entry points.',
      'Both branches keep the site focus on practical development and guided support.'
    ],
    cardsTitle: 'Project Branches',
    cards: [
      { title: 'College Projects', text: 'IEEE ideas, advanced domains, flexible class hours, and implementation support.', image: 'assets/gallery/1.jpg' },
      { title: 'School Projects', text: 'Age-appropriate innovation paths for early technology exploration.', image: 'assets/gallery/2.jpg' }
    ],
    highlightsTitle: 'Highlights',
    highlights: [
      'Guided support for student project execution',
      'Domain coverage across embedded, robotics, IoT, programming, and image processing',
      'A practical bridge between learning and implementation'
    ],
    secondaryTitle: 'Popular Project Ideas',
    secondaryItems: [
      'Intelligent blind stick',
      'Automatic line follower robot',
      'Obstacle avoider bot',
      'Radar using ultrasonic sensor',
      'Traffic control system',
      'Automatic home sweeper device',
      'Mobile-controlled robotic systems',
      'Password controlled applications'
    ]
  },
  '/academic-projects/college-projects': {
    eyebrow: 'Academic Projects',
    title: 'College Projects',
    intro:
      'The College Projects page showcases a broad list of build domains and positions Icraf as a practical partner for implementation-oriented student work.',
    heroImage: 'assets/gallery/1.jpg',
    paragraphs: [
      'The page highlights flexibility, faculty support, and the opportunity to implement your own ideas with guided help.',
      'It keeps that multi-domain catalog feel while making the content easier to browse.'
    ],
    cardsTitle: 'Project Domains',
    cards: [
      { title: 'Embedded Systems', text: 'Controller-based academic builds and electronics project support.', image: 'assets/gallery/1.jpg' },
      { title: 'Robotics', text: 'Movement, sensing, and automation-oriented college project ideas.', image: 'assets/gallery/2.jpg' },
      { title: 'IoT', text: 'Connected-system builds for monitoring, automation, and smart workflows.', image: 'assets/gallery/4.jpg' },
      { title: 'Drone Designing', text: 'Aerial system concepts and practical prototype support.', image: 'assets/gallery/3.jpg' },
      { title: 'Biomedical', text: 'Health-oriented electronics and assistive project concepts.', image: 'assets/gallery/5.jpg' },
      { title: 'Raspberry Pi / Python', text: 'Small-system computing and scripting-based implementation ideas.', image: 'assets/gallery/6.jpg' },
      { title: 'Programming', text: 'Software-first student project support.', image: 'assets/gallery/7.jpg' },
      { title: 'Image Processing', text: 'Visual-data and image-analysis project guidance.', image: 'assets/gallery/8.jpg' }
    ],
    highlightsTitle: 'Highlights',
    highlights: [
      'IEEE project support',
      'Flexible class hours',
      'Implement your own ideas',
      'Hands-on development',
      'Experienced faculty support',
      'Root-level classes on the respective domains'
    ],
    secondaryTitle: 'Target Students and Domains',
    secondaryItems: [
      'Suitable for BE, BTech, ME, MTech, BCA, MCA, B.Voc, BSc, and Polytechnic students',
      'Automation, Robotics, Biomedical, and Communication projects',
      'IoT-based monitoring and control systems',
      'Drone designing and Raspberry Pi based implementations',
      'Programming, Software Testing, Image Processing, MATLAB, and LabVIEW work'
    ]
  },
  '/academic-projects/school-projects': {
    eyebrow: 'Academic Projects',
    title: 'School Projects',
    intro:
      'The School Projects branch is aimed at early technology exploration with approachable themes and guided development support.',
    heroImage: 'assets/gallery/2.jpg',
    paragraphs: [
      'This part of the site gave younger students an entry point into practical science and technology work without overwhelming domain complexity.',
      'The page keeps that lighter, idea-friendly character while fitting into the same overall site structure.'
    ],
    cardsTitle: 'Project Themes',
    cards: [
      { title: 'Basic Electronics', text: 'Simple interactive builds for practical understanding.', image: 'assets/gallery/1.jpg' },
      { title: 'Science & Innovation', text: 'Project support for creative school-level demonstrations.', image: 'assets/gallery/2.jpg' },
      { title: 'Automation Ideas', text: 'Simple smart concepts that connect learning with making.', image: 'assets/gallery/4.jpg' },
      { title: 'Programming Concepts', text: 'Friendly entry points into logic and digital creation.', image: 'assets/gallery/6.jpg' }
    ],
    highlightsTitle: 'Highlights',
    highlights: [
      'School-friendly project guidance',
      'Practical exposure to technology at an early stage',
      'Good stepping stone into future workshop programs'
    ],
    secondaryTitle: 'Benefits',
    secondaryItems: [
      'Encourages curiosity and creativity',
      'Introduces technology through approachable builds',
      'Builds confidence before advanced training stages'
    ]
  },
  '/certified-courses': {
    eyebrow: 'Certified Courses',
    title: 'Certified Courses',
    intro:
      'Icraf Technologies presents certified training as a path for re-skilling, skill upgrading, and validating practical learning through structured programs.',
    heroImage: 'assets/slider/slide-5.jpg',
    paragraphs: [
      'Certified courses are part of the same practical, flexible learning model followed across the site.',
      'These offerings were created to meet the diverse training and development needs of industries, students, and working adults through part-time professional diploma and certificate programs.',
      'Courses range from grass-root level to advanced level and are designed to enhance competencies for technical jobs through practical and hands-on training.'
    ],
    cardsTitle: 'What The Certified Track Emphasizes',
    cards: [
      { title: 'Basic Embedded Systems & Robotics', text: 'A 30-day track covering electronics basics, controllers, C programming, sensors, displays, motors, wireless communication, robotic assembly, and project work.', image: 'assets/slider/slide-5.jpg' },
      { title: 'Advanced Embedded Systems & Robotics', text: 'A 90-day advanced program with Arduino, PIC, ARM, Raspberry Pi, Python, IoT, automation, long-distance communication, and integrated assignments.', image: 'assets/slider/07.jpg' },
      { title: 'Drone Designing', text: 'A 45-day program introducing UAV design selection, hardware, ESC, BLDC, gyroscope, accelerometer, barometer, fabrication, configuration, take-off, and landing sessions.', image: 'assets/slider/slide-3.jpg' },
      { title: 'Image Processing', text: '30-day and 90-day options using MATLAB or Python/OpenCV, including enhancement, filtering, segmentation, transforms, multiresolution processing, and projects.', image: 'assets/slider/s01.jpg' }
    ],
    highlightsTitle: 'Highlights',
    highlights: [
      'Certificate-backed practical training',
      'Unique candidate ID for authenticity',
      'Useful for re-skilling and skill upgrading',
      'Aligned with the Icraf Technologies hands-on training model'
    ],
    secondaryTitle: 'Common Outcomes',
    secondaryItems: [
      'Suitable courses available for undergraduate and graduate students',
      'Courses enriched with more practical and hands-on training',
      'Flexible and convenient study options for students',
      'Full-time and part-time classes available',
      'Certificates with unique IDs for authenticity'
    ]
  },
  '/contact': {
    eyebrow: 'Contact Us',
    title: 'Contact Icraf Technologies',
    intro:
      'Visitors can contact the team directly for enquiries, appointments, workshop availability, and CV submissions.',
    heroImage: 'assets/slider/07.jpg',
    paragraphs: [
      'Address: VCP Building, Kanjiramkulam, Trivandrum.',
      'Primary contact number: +91 7012215838.',
      'The contact page also asked applicants to send their CV to icraftechnologies@gmail.com.'
    ],
    cardsTitle: 'Reach Us',
    cards: [
      { title: 'Phone', text: '+91 7012215838', image: 'assets/gallery/7.jpg', meta: 'Monday to Saturday' },
      { title: 'Email', text: 'icraftechnologies@gmail.com', image: 'assets/gallery/8.jpg', meta: 'Enquiries and CV' },
      { title: 'Office', text: 'VCP Building, Kanjiramkulam, Trivandrum', image: 'assets/slider/slide-4.jpg', meta: '09:00 AM - 05:00 PM' }
    ],
    highlightsTitle: 'What To Contact Us For',
    highlights: [
      'Workshop and internship availability',
      'Academic project guidance',
      'Certified course enquiries',
      'Appointment scheduling',
      'CV submissions and general questions'
    ],
    note: 'For admissions, training availability, or project discussions, use the phone numbers or email addresses listed above.'
  }
};
