import {
  SchoolStats,
  Notice,
  SchoolEvent,
  GalleryItem,
  Achievement,
  Facility,
  LeadershipMember,
  SiteSettings,
} from "@/types";

export const siteSettings: SiteSettings = {
  schoolName: "Sukhram Singh Modern Public School",
  hindiName: "सुखराम सिंह मॉडर्न पब्लिक स्कूल",
  udiseCode: "",
  establishedYear: 2014,
  address: "Madhupur, Bat Bantara, Robertsganj, Sonbhadra, Uttar Pradesh, India – 231216",
  village: "Madhupur / Bat Bantara",
  block: "Robertsganj",
  district: "Sonbhadra",
  state: "Uttar Pradesh",
  pincode: "231216",
  schoolType: "Co-educational (Classes 1 to 8)",
  managementType: "Elementary School (Classes 1 to 8)",
  officialPhonePlaceholder: "Contact desk being updated",
  officialEmailPlaceholder: "Email desk being updated",
  officeHours: "Monday to Saturday: 8:00 AM – 2:30 PM",
  bannerNotice: "Sample Website Concept • Admissions Consultation Available for Classes 1 to 8 (Madhupur, Robertsganj)",
};

export const provisionalStats: SchoolStats = {
  established: 2014,
  students: 626,
  teachers: 21,
  classrooms: 21,
  classesRange: "Classes 1 to 8",
  isVerified: false, // Marked pending verification per directory data
  lastUpdated: "Academic Session 2024–25 (Provisional Directory Record)",
};

export const academicDivisions = [
  {
    id: "primary",
    title: "Primary Education",
    subtitle: "Foundational Years",
    classes: "Classes 1 – 5",
    ageGroup: "6 – 10 Years",
    description:
      "A nurturing learning environment focusing on literacy, numeracy, cognitive development, curiosity, and moral values through interactive classroom experiences.",
    highlights: [
      "Activity-based foundational literacy and numeracy",
      "Language development (Hindi & English)",
      "Environmental Studies & Scientific Curiosity",
      "Creative arts, motor skill enhancement & play-way learning",
    ],
    image:
      "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=800&q=80",
    href: "/academics/primary",
  },
  {
    id: "upper-primary",
    title: "Upper Primary Education",
    subtitle: "Preparatory & Conceptual Stage",
    classes: "Classes 6 – 8",
    ageGroup: "11 – 14 Years",
    description:
      "Rigorous subject-specific curriculum designed to build critical thinking, analytical reasoning, scientific temperament, and disciplined study habits.",
    highlights: [
      "Conceptual Mathematics, General Science & Social Sciences",
      "Digital learning & introductory computer science concepts",
      "Structured assessments and continuous academic feedback",
      "Debate, elocution, quiz competitions, and sports participation",
    ],
    image:
      "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=800&q=80",
    href: "/academics/upper-primary",
  },
  {
    id: "methodology",
    title: "Academic Development & Pedagogy",
    subtitle: "Holistic Teaching Framework",
    classes: "Faculty & Curriculum",
    ageGroup: "All Grades",
    description:
      "Modern pedagogical framework combining traditional discipline with progressive, student-centered learning methodologies to unlock every learner's potential.",
    highlights: [
      "Interactive classroom discussions and collaborative group projects",
      "Regular diagnostic evaluations and remedial academic support",
      "Emphasis on character building, moral ethics, and civic responsibility",
      "Technology-assisted audio-visual learning tools",
    ],
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80",
    href: "/academics/teaching-methodology",
  },
];

export const facilitiesData: Facility[] = [
  {
    id: "classrooms",
    title: "Learning Classrooms",
    slug: "classrooms",
    category: "Academic Infrastructure",
    tagline: "Spacious, well-ventilated, and organized learning spaces",
    description:
      "Sukhram Singh Modern Public School features 21 dedicated learning classrooms designed to provide an optimal academic atmosphere. Each classroom is arranged with age-appropriate seating, chalkboard/whiteboard installations, and adequate natural lighting to support focused study.",
    features: [
      "21 structured instructional classrooms",
      "Ample natural daylight and ventilation",
      "Ergonomic student seating arrangements",
      "Dedicated display boards for student art and academic projects",
    ],
    image:
      "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1000&q=80",
    iconName: "BookOpen",
  },
  {
    id: "library",
    title: "School Library",
    slug: "library",
    category: "Knowledge Resource",
    tagline: "Cultivating a lifelong passion for reading and inquiry",
    description:
      "The institution maintains a dedicated school library stocked with academic textbooks, reference materials, children's literature, storybooks, and educational periodicals. It serves as a quiet reading haven where students expand their worldview and vocabulary.",
    features: [
      "Comprehensive collection of children's literature & storybooks",
      "Reference books in Hindi, English, Mathematics, and Science",
      "Quiet reading environment supervised by academic staff",
      "Regular library periods integrated into the weekly timetable",
    ],
    image:
      "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1000&q=80",
    iconName: "Library",
  },
  {
    id: "computer-lab",
    title: "Computer Laboratory & ICT",
    slug: "computer-ict",
    category: "Technology",
    tagline: "Building digital literacy for 21st-century learners",
    description:
      "Equipped with computer workstations, the school provides foundational digital literacy sessions. Students are introduced to computer basics, keyboard skills, educational software, and safe internet usage under faculty guidance.",
    features: [
      "Desktop computing systems for student practice",
      "Foundational computer science syllabus (Classes 1–8)",
      "Supervised internet infrastructure for educational research",
      "Practical exercises in office tools, typing, and algorithmic thinking",
    ],
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=80",
    iconName: "Monitor",
  },
  {
    id: "digital-learning",
    title: "Digital Board & Visual Learning",
    slug: "digital-learning",
    category: "Smart Education",
    tagline: "Transforming abstract concepts into visual understanding",
    description:
      "Equipped with digital presentation boards and audio-visual instructional resources to bring science, geography, and mathematics concepts alive through animations, educational videos, and interactive diagrams.",
    features: [
      "Digital display boards for multimedia presentations",
      "Visual learning modules for complex science and math topics",
      "Enhanced student engagement and conceptual retention",
      "Interactive quizzes and educational screenings",
    ],
    image:
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1000&q=80",
    iconName: "Tv",
  },
  {
    id: "drinking-water",
    title: "Clean Drinking Water & Sanitation",
    slug: "sanitation",
    category: "Health & Safety",
    tagline: "Uncompromising standards of hygiene, health, and dignity",
    description:
      "The health and hygiene of our students is of paramount importance. The school provides verified potable drinking water facilities and separate, regularly sanitized toilet blocks for boys and girls, complete with functional handwashing stations.",
    features: [
      "Safe and purified potable drinking water facility",
      "Separate toilet blocks for boys and girls",
      "Dedicated handwashing stations with regular soap supply",
      "Daily hygiene protocols and clean campus maintenance",
    ],
    image:
      "https://images.unsplash.com/photo-1584697964190-7bb8c1605ecf?auto=format&fit=crop&w=1000&q=80",
    iconName: "ShieldCheck",
  },
  {
    id: "playground",
    title: "Sports & Physical Amenities",
    slug: "playground",
    category: "Physical Fitness",
    tagline: "Fostering team spirit, resilience, and physical vitality",
    description:
      "Open outdoor activity space where children engage in physical exercise, morning assemblies, team games, athletics, and cultural events. Regular sports drills develop agility, stamina, and healthy sportsmanship.",
    features: [
      "Morning assembly and physical drill grounds",
      "Track events, Kho-Kho, Kabaddi, and badminton facilities",
      "Annual Sports Day celebrations and team competitions",
      "Physical training supervised by experienced educators",
    ],
    image:
      "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1000&q=80",
    iconName: "Activity",
  },
];

export const whyChooseUs = [
  {
    title: "Student-Centred Learning",
    description:
      "Every child receives individual mentorship, individualized attention, and tailored encouragement to cultivate unique strengths.",
    icon: "HeartHandshake",
  },
  {
    title: "Academic Development",
    description:
      "Structured curriculum focusing on deep conceptual comprehension rather than rote learning, establishing strong foundational skills.",
    icon: "GraduationCap",
  },
  {
    title: "Experienced Faculty",
    description:
      "A committed team of 21 qualified educators dedicated to student progress, ethical mentorship, and pedagogical excellence.",
    icon: "Users",
  },
  {
    title: "Digital Learning Environment",
    description:
      "Modern integration of digital boards, computer infrastructure, and multimedia tools into classroom discussions.",
    icon: "Laptop",
  },
  {
    title: "Co-curricular Activities",
    description:
      "Vibrant calendar of cultural celebrations, speech competitions, art exhibitions, and athletic meets throughout the academic year.",
    icon: "Trophy",
  },
  {
    title: "Values and Discipline",
    description:
      "Instilling core Indian cultural values, civic duty, integrity, mutual respect, and disciplined daily routines.",
    icon: "Compass",
  },
];

export const initialNotices: Notice[] = [
  {
    id: "not-001",
    title: "Commencement of Admission Enquiries for Academic Session 2025–2026",
    date: "2025-03-01",
    category: "Admission",
    summary:
      "Parents seeking admission for their wards in Classes 1 to 8 for the upcoming academic session may submit an online enquiry or visit the administrative office.",
    content:
      "Sukhram Singh Modern Public School, Madhupur, invites admission enquiries for Classes 1 to 8 for the academic year 2025–26. Parents are requested to collect or download the enquiry form. Necessary documents include Birth Certificate, Transfer Certificate (if applicable), Student Aadhar Card, and recent passport-size photographs. For assistance, contact the school office during working hours.",
    pdfUrl: "#",
    isImportant: true,
    published: true,
  },
  {
    id: "not-002",
    title: "Annual Sports & Athletic Meet 2025 Schedule",
    date: "2025-02-15",
    category: "Event",
    summary:
      "The Annual Sports Day will feature track races, team sports, and yoga displays. Parents are cordially invited to encourage young athletes.",
    content:
      "The institution will organize its Annual Sports Day on the campus grounds. Students from both Primary (Classes 1–5) and Upper Primary (Classes 6–8) divisions will participate in 100m sprint, relay race, long jump, kho-kho, and yogic drills. Parents and guardians are invited to attend.",
    pdfUrl: "#",
    isImportant: false,
    published: true,
  },
  {
    id: "not-003",
    title: "Schedule for Summative Assessment II (Annual Examination)",
    date: "2025-02-05",
    category: "Academic",
    summary:
      "Detailed date-sheet for the Annual Academic Assessment has been released. Regular revision classes are underway.",
    content:
      "The Summative Assessment II for Classes 1 through 8 will commence in March. The detailed subject-wise timetable is displayed on the school notice board and available at the office counter. 100% attendance is advised during revision lectures.",
    pdfUrl: "#",
    isImportant: true,
    published: true,
  },
  {
    id: "not-004",
    title: "Parent-Teacher Interaction Meeting (PTM) Notification",
    date: "2025-01-20",
    category: "Circular",
    summary:
      "Quarterly interactive session between teachers and parents to review student academic progress and holistic development.",
    content:
      "A Parent-Teacher Meeting will be held from 9:00 AM to 1:00 PM. Parents are encouraged to discuss test results, behavioral development, and attendance records with respective class teachers.",
    pdfUrl: "#",
    isImportant: false,
    published: true,
  },
  {
    id: "not-005",
    title: "Republic Day Celebration & Cultural Exhibition",
    date: "2025-01-18",
    category: "Celebration",
    summary:
      "Flag hoisting ceremony followed by national patriotic songs, dance performances, and an exhibition of student artwork.",
    content:
      "The school will observe the 76th Republic Day with patriotic fervour. Flag hoisting will take place at 8:30 AM, followed by a march-past, speech competitions, and cultural presentations by students.",
    pdfUrl: "#",
    isImportant: false,
    published: true,
  },
];

export const initialEvents: SchoolEvent[] = [
  {
    id: "ev-001",
    title: "National Science Day Exhibition & Quiz",
    date: "February 28, 2025",
    time: "09:30 AM – 01:30 PM",
    location: "School Main Hall & Science Displays",
    category: "Academic",
    description:
      "Upper primary students present working models on renewable energy, water conservation, and agricultural science alongside an inter-house science quiz.",
    image:
      "https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&w=800&q=80",
    isUpcoming: true,
  },
  {
    id: "ev-002",
    title: "Annual Sports Meet & Athletics Championship",
    date: "March 15, 2025",
    time: "08:30 AM – 03:00 PM",
    location: "Campus Sports Grounds",
    category: "Sports",
    description:
      "Field athletics, sprints, obstacle races, tug-of-war, and prize distribution honoring athletic excellence and sportsmanship.",
    image:
      "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=800&q=80",
    isUpcoming: true,
  },
  {
    id: "ev-003",
    title: "Environmental Awareness & Tree Plantation Drive",
    date: "April 22, 2025",
    time: "09:00 AM – 11:30 AM",
    location: "Campus Perimeter & Surrounding Madhupur",
    category: "Celebration",
    description:
      "Students plant saplings and organize an awareness rally emphasizing local ecology, cleanliness, and water preservation.",
    image:
      "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80",
    isUpcoming: true,
  },
  {
    id: "ev-004",
    title: "Independence Day Celebrations & Cultural Show",
    date: "August 15, 2024",
    time: "08:00 AM – 12:00 PM",
    location: "Assembly Grounds",
    category: "Cultural",
    description:
      "Ceremonial flag unfurling, national anthem, speech contests in Hindi and English, and folk dance performances.",
    image:
      "https://images.unsplash.com/photo-1532375810709-75b1da00537c?auto=format&fit=crop&w=800&q=80",
    isUpcoming: false,
  },
];

export const galleryItems: GalleryItem[] = [
  {
    id: "gal-01",
    title: "Interactive Classroom Session",
    category: "Classrooms",
    imageUrl:
      "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1000&q=80",
    caption:
      "Primary school learners engaged in guided reading and collaborative learning exercises.",
    date: "2024-11-10",
  },
  {
    id: "gal-02",
    title: "Campus Front Architecture & Entrance",
    category: "Campus",
    imageUrl:
      "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&w=1000&q=80",
    caption:
      "Main entrance and open grounds of the school in Madhupur, Sonbhadra.",
    date: "2024-10-15",
  },
  {
    id: "gal-03",
    title: "School Library Reading Corner",
    category: "Campus",
    imageUrl:
      "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1000&q=80",
    caption:
      "Students exploring reference literature, general knowledge, and story collections.",
    date: "2024-09-20",
  },
  {
    id: "gal-04",
    title: "Digital Learning & Audio-Visual Class",
    category: "Classrooms",
    imageUrl:
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1000&q=80",
    caption:
      "Demonstration of science concepts using digital board and educational media.",
    date: "2024-11-05",
  },
  {
    id: "gal-05",
    title: "Computer Laboratory Practical",
    category: "Student Activities",
    imageUrl:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=80",
    caption:
      "Students practicing foundational digital literacy and basic keyboard applications.",
    date: "2024-10-28",
  },
  {
    id: "gal-06",
    title: "Annual Sports Sprint Competition",
    category: "Sports",
    imageUrl:
      "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1000&q=80",
    caption:
      "Athletics championship fostering physical fitness, speed, and competitive spirit.",
    date: "2024-12-14",
  },
  {
    id: "gal-07",
    title: "Cultural Folk Dance & Music Presentation",
    category: "Cultural Activities",
    imageUrl:
      "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1000&q=80",
    caption:
      "Students presenting vibrant cultural traditions during national day celebrations.",
    date: "2024-08-15",
  },
  {
    id: "gal-08",
    title: "Art & Handcraft Creative Exhibition",
    category: "Student Activities",
    imageUrl:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1000&q=80",
    caption:
      "Handmade crafts, painting, and drawing projects developed by young scholars.",
    date: "2024-11-22",
  },
];

export const achievementsData: Achievement[] = [
  {
    id: "ach-1",
    title: "District Academic Merit Recognition",
    category: "Academic",
    year: "2024",
    badgeText: "Academic Merit",
    description:
      "Students of Class 8 demonstrated commendable academic results in district-level upper primary evaluation benchmarks.",
  },
  {
    id: "ach-2",
    title: "Inter-School Sports Championship — Kho-Kho & Athletics",
    category: "Sports",
    year: "2024",
    badgeText: "Sports Laurels",
    description:
      "School sports contingent secured top placements in block-level track sprints and traditional Kho-Kho tournaments.",
  },
  {
    id: "ach-3",
    title: "Block Level Hindi Essay & Elocution Competition",
    category: "Cultural",
    year: "2023",
    badgeText: "Elocution Trophy",
    description:
      "Upper primary pupils won 1st and 2nd prizes for thoughtful presentations on national integration and rural development.",
  },
  {
    id: "ach-4",
    title: "Clean Campus & Eco-Initiative Commendation",
    category: "Recognition",
    year: "2023",
    badgeText: "Eco-Campus",
    description:
      "Recognized by local community councils for exemplary sanitation maintenance, tree plantation drives, and cleanliness protocols.",
  },
];

export const leadershipMembers: LeadershipMember[] = [
  {
    id: "chairman",
    name: "Office of the Chairman",
    designation: "Chairman, School Management Committee",
    qualifications: "[To be updated by School Management]",
    isPendingVerification: true,
    messagePreview:
      "Our institution was founded in 2014 with an enduring conviction: to bring disciplined, values-grounded, and forward-looking education to the youth of Madhupur and Robertsganj.",
    fullMessage:
      "Welcome to Sukhram Singh Modern Public School. Established in 2014, our institution continues to serve our community with dedication. We believe that true education does not simply impart facts; it builds strong moral character, instills self-reliance, and equips students with the tools to become responsible citizens of India.\n\nEvery student who walks through our doors is valued and encouraged. We are committed to continuous improvement of infrastructure, modern pedagogical approaches, and supporting our dedicated faculty of 21 educators. We look forward to partnering with parents in guiding our children toward bright futures.",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "principal",
    name: "Office of the Principal",
    designation: "Principal, Sukhram Singh Modern Public School",
    qualifications: "[To be updated by School Management]",
    isPendingVerification: true,
    messagePreview:
      "We believe education is the spark that transforms young minds into curious, capable, and compassionate individuals prepared to meet the challenges of life.",
    fullMessage:
      "Dear Students, Parents, and Well-Wishers,\n\nIt is an honor to welcome you to Sukhram Singh Modern Public School, Madhupur. Our school provides a balanced educational environment spanning foundational primary learning through analytical upper primary studies.\n\nOur philosophy centers on three pillars: academic diligence, moral integrity, and physical vitality. Through experienced instruction, audio-visual smart learning, and co-curricular pursuits, we strive to give every student the guidance they deserve.\n\nWe encourage active parental partnership, open communication, and consistent attendance. Together, we nurture confident leaders for tomorrow.",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80",
  },
];

export const admissionFaqs = [
  {
    q: "Which classes are offered for admission?",
    a: "Sukhram Singh Modern Public School offers admission for Classes 1 through 8 (Co-educational). Active divisions comprise Primary (Classes 1–5) and Upper Primary (Classes 6–8).",
  },
  {
    q: "Where is the campus located in Sonbhadra?",
    a: "The school campus is located at Madhupur (Bat Bantara), within the Robertsganj block of Sonbhadra district, Uttar Pradesh – 231216.",
  },
  {
    q: "What documents are required at the time of admission?",
    a: "Required documents include: (1) Copy of Student Birth Certificate, (2) Previous Class Report Card / Transfer Certificate (if applicable), (3) Student & Parent Aadhar Cards, (4) Passport-size photographs (4 copies), and (5) Completed Admission Form.",
  },
  {
    q: "What is the fee structure?",
    a: "Fees are determined on a nominal, transparent schedule in accordance with state educational guidelines. Detailed fee schedules for Classes 1 to 8 can be obtained in person from the school administrative office.",
  },
  {
    q: "How can parents submit an enquiry?",
    a: "Parents can complete the quick Online Admission Enquiry Form on this website, or visit the school office in Madhupur, Robertsganj during working hours (8:00 AM – 2:30 PM, Monday to Saturday).",
  },
];

