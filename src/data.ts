import { College, School, Testimonial, GalleryItem } from "./types";

export const STATS = [
  { value: 50, suffix: "+", label: "Partner Schools" },
  { value: 25, suffix: "+", label: "Colleges Connected" },
  { value: 10000, suffix: "+", label: "Enrolled Students" },
  { value: 500, suffix: "+", label: "A-Grade Faculty" },
];

export const COLLEGES: College[] = [
  {
    id: "col-1",
    name: "Apex Engineering College",
    category: "Engineering",
    image: "https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=1000&auto=format&fit=crop",
    shortDescription: "A premier engineering institution fostering cutting-edge innovation and high-tech research labs.",
    longDescription: "Apex Engineering College is globally recognized for its contribution to technological advancement. Established to provide state-of-the-art educational infrastructure, Apex prides itself on top-tier placement records, international research papers, and a vibrant community of budding engineers.",
    programsOffered: ["B.Tech Computer Science", "B.Tech Electronics & Communication", "M.Tech Robotics & AI", "Ph.D in Nanotechnology"],
    location: "Metro Academic Hub, Sector-A",
    facilities: ["Advanced AI Lab", "24/7 Smart Library", "Robotics Incubation Center", "Hi-Tech CAD Studio"],
    establishmentYear: 2004,
    rating: 4.8,
  },
  {
    id: "col-2",
    name: "Universal College of Arts & Sciences",
    category: "Arts & Science",
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1000&auto=format&fit=crop",
    shortDescription: "Empowering minds through liberal arts, theoretical physics, dynamic literary pursuits, and scientific inquiry.",
    longDescription: "With over two decades of heritage, the Universal College of Arts & Sciences offers an elite academic environment designed for holistic development. We focus heavily on critical thinking, comprehensive humanities, core physical sciences, and modern communication media.",
    programsOffered: ["B.Sc Applied Physics", "B.A. English Literature", "M.Sc Computational Chemistry", "M.A. Clinical Psychology"],
    location: "Greenwood University Valley",
    facilities: ["State-of-Chemistry Lab", "Modern Amphitheater", "Digital Linguistics Center", "Sports Arena"],
    establishmentYear: 1998,
    rating: 4.7,
  },
  {
    id: "col-3",
    name: "Summit Business Management College",
    category: "Management",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=1000&auto=format&fit=crop",
    shortDescription: "Shaping the next generation of global executives, innovative entrepreneurs, and financial wizards.",
    longDescription: "Summit Business Management College offers a rigorous program developed in synergy with industry giants. By blending case study methodologies, practical internship residencies, and leadership retreats, we prepare young graduates for instantaneous business impact on the world stage.",
    programsOffered: ["MBA Global Business", "BBA Digital Marketing", "B.Com Financial Analysis", "Executive Fellowship in Leadership"],
    location: "Downtown Financial District",
    facilities: ["Real-time Mock Trading Floor", "Startup Incubator Studio", "Behavioral Economics Lab", "Executive Lounge"],
    establishmentYear: 2008,
    rating: 4.9,
  },
  {
    id: "col-4",
    name: "Nexus Technical Institute",
    category: "Technology",
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1000&auto=format&fit=crop",
    shortDescription: "Specialized vocational and advanced technical programs focusing on software engineering and cloud computing.",
    longDescription: "Nexus Technical Institute stands at the intersection of technical excellence and creative application. We partner with technological giants to ensure our curriculum represents state-of-the-industry demands in cybersecurity, cloud architectures, and machine learning structures.",
    programsOffered: ["B.Sc Cloud Computing", "Advanced Diploma in Cybersecurity", "Full-Stack Software Engineering Practitioner"],
    location: "Tech Campus Lane, Silicon East",
    facilities: ["AWS Cloud Sandbox Lab", "Cyberwarfare Simulation Lab", "Virtual Reality Sandbox", "Interactive Classrooms"],
    establishmentYear: 2012,
    rating: 4.6,
  }
];

export const SCHOOLS: School[] = [
  {
    id: "sch-1",
    name: "UNAI International Smart School",
    type: "International School",
    image: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?q=80&w=1000&auto=format&fit=crop",
    shortDescription: "An advanced smart campus utilizing personalized instructional methodologies and global standard curriculum.",
    longDescription: "UNAI International Smart School is a beacon of early and higher child development. Integrating smart interactive boards in every classroom, we focus on bilingual competency, digital learning architectures, and global human values, training students of primary and secondary stages to think critically.",
    programs: ["Pre-Kindergarten to Grade 10", "International Baccalaureate Pathway", "Digital Literacy Foundation"],
    facilities: ["Acoustic Music Studio", "Smart Classroom Ecosystem", "Olympic Indoor Pool", "Kids Science Playground"],
    location: "Orchard Park Residency, East Zone",
    establishmentYear: 2015,
    curriculum: "IGCSE",
    rating: 4.9,
  },
  {
    id: "sch-2",
    name: "Vanguard Primary Academy",
    type: "Primary School",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=1000&auto=format&fit=crop",
    shortDescription: "Nurturing curiosity, foundational skills, artistic creation, and play-based cognitive development in young children.",
    longDescription: "At Vanguard Primary, we believe a child's early education sets the course of their scientific, social, and emotional trajectory. Our specialized Montessori-influenced approach offers highly structured, engaging environments that keep kids joyful and highly creative.",
    programs: ["Nursery & Kindergarten", "Primary Level Grade-1 to 5", "Expressive Creative Arts Program"],
    facilities: ["Montessori Play Studio", "Children's Botanical Garden", "Creative Crafts Lab", "Scribble Wall Zone"],
    location: "Sunnyvale Meadows",
    establishmentYear: 2010,
    curriculum: "ICSE",
    rating: 4.7,
  },
  {
    id: "sch-3",
    name: "Horizon Secondary School",
    type: "Secondary School",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1000&auto=format&fit=crop",
    shortDescription: "Rigorous academic pathways preparing middle-school and secondary teenagers for board examinations and higher university setups.",
    longDescription: "Horizon Secondary School provides dynamic learning modules engineered to stimulate intellectual stamina. Along with strong standard STEM alignments, our students enjoy professional sports coaching, debater organizations, and deep scientific focus that helps them succeed globally.",
    programs: ["Grade 6 to Grade 10", "National STEM Preparatory Route", "Active Leadership & Public Debate"],
    facilities: ["Premium Physics & Chemistry Labs", "Eco-Science Greenhouse", "Multi-sports Grass Court", "Digital Library Zone"],
    location: "Heritage Fort Sector",
    establishmentYear: 2001,
    curriculum: "CBSE",
    rating: 4.8,
  },
  {
    id: "sch-4",
    name: "Pinnacle Higher Secondary School",
    type: "Higher Secondary",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1000&auto=format&fit=crop",
    shortDescription: "Pre-university boarding and day-school offering specialized majors in Science, Tech, and Commerce.",
    longDescription: "Pinnacle prepares model teenagers for premier competitive exams. Our modern methodology balances severe scientific concepts with computer science training and accounting modeling, enabling students to crack competitive admissions streams with record successes.",
    programs: ["Grade 11 & 12 (Science Stream)", "Grade 11 & 12 (Commerce & Econ Stack)", "Joint Competitive Exam Coaching Track"],
    facilities: ["Modern Robotics STEM Lab", "Advanced Computer Programming Room", "Career Counseling wing", "Meditation Studio"],
    location: "Mountain View Enclave",
    establishmentYear: 1995,
    curriculum: "State Board",
    rating: 4.6,
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t-1",
    name: "Anjali Mehta",
    institution: "Apex Engineering College",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop",
    role: "Student",
    feedback: "UNAI Academy made my transition from secondary school to apex engineering completely seamless! The career guidance counsel matching tools are incredible.",
    rating: 5,
  },
  {
    id: "t-2",
    name: "David Chen",
    institution: "Summit Business Management College",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=400&auto=format&fit=crop",
    role: "Alumni",
    feedback: "The internship partnership programs connect you instantly to global corporations in the financial and digital district. It defined my leadership pathway.",
    rating: 5,
  },
  {
    id: "t-3",
    name: "Priyah Sharma",
    institution: "UNAI International Smart School",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop",
    role: "Student",
    feedback: "Our classrooms are extremely tech-integrated, and studying feels active and personalized rather than boring. The STEM labs are absolute wonderlands!",
    rating: 5,
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g-1",
    title: "Modern Campus Archway",
    category: "College",
    image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "g-2",
    title: "AI & Innovation Laboratory",
    category: "Lab",
    image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "g-3",
    title: "Grand Central Library and Study Lounge",
    category: "Library",
    image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "g-4",
    title: "Smart Classroom Active Interaction",
    category: "School",
    image: "https://images.unsplash.com/photo-1544717297-fa95b6ee9643?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "g-5",
    title: "Annual Student Excellence Ceremony",
    category: "Events",
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "g-6",
    title: "Primary Kids Botanical Learning",
    category: "School",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=800&auto=format&fit=crop",
  }
];

export const WHY_CHOOSE_US = [
  {
    iconName: "GraduationCap",
    title: "Quality Education",
    desc: "Rigorous high-grade academic courses designed by industry practitioners and Ivy scholars.",
  },
  {
    iconName: "BookOpen",
    title: "Modern Curriculum",
    desc: "Agile educational standards incorporating digital computational models and liberal logic.",
  },
  {
    iconName: "Laptop",
    title: "Smart Learning",
    desc: "Interactive whiteboard learning arrays, continuous remote portals, and customized tools.",
  },
  {
    iconName: "Users",
    title: "Experienced Faculty",
    desc: "Dedicated subject experts committed to student scientific and emotional development.",
  },
  {
    iconName: "Globe",
    title: "Global Exposure",
    desc: "Exchange summits, international competition cohorts, and dynamic dual academic schemes.",
  },
  {
    iconName: "Award",
    title: "Career Development",
    desc: "Continuous recruitment partnerships, corporate internship pipelines, and mock trading rigs.",
  }
];
