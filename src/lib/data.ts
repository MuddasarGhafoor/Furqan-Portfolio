import type {
  AboutData,
  Achievement,
  ContactData,
  Education,
  Experience,
  FooterData,
  PersonalInfo,
  Project,
  Service,
  Skill,
  SocialLink,
  Stat,
  Testimonial,
} from '@/types';

// Navigation
export const navLinks: { id: string; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "journey", label: "Journey" },
  { id: "skills", label: "Skills" },
  { id: "services", label: "Services" },
  { id: "testimonials", label: "Testimonials" },
  { id: "contact", label: "Contact" },
];

// Footer
export const footerData: FooterData = {
  name: "Furqan Arshad",
  role: "React & Next.js Developer",
  copyright: "All rights reserved.",
};

// Personal Info
export const personalInfo: PersonalInfo = {
  name: "Furqan Arshad",
  roles: ["React & Next.js Developer", "Full Stack Developer", "UI/UX Enthusiast", "Problem Solver"],
  introduction: "I'm a React & Next.js developer focused on building scalable, high-performance web applications. I specialize in developing modern frontend architectures, integrating REST APIs, and designing database-driven systems.",
  status: "Available for work",
  imageUrl: "/Furqan.png",
  projectsLink: "#projects",
  contactLink: "#contact",
};

// Social Links
export const socialLinks: SocialLink[] = [
  {
    id: 1,
    name: "LinkedIn",
    url: "https://linkedin.com/in/furqan",
  },
  {
    id: 2,
    name: "GitHub",
    url: "https://github.com/furqan",
  },
  {
    id: 3,
    name: "Twitter",
    url: "https://twitter.com/furqan",
  },
  {
    id: 4,
    name: "YouTube",
    url: "https://youtube.com/furqan",
  },
];

// About Page Data
export const aboutData: AboutData = {
  bio: "I'm a passionate React & Next.js developer with 3+ years of experience building scalable, high-performance web applications. My journey in web development started with a curiosity for creating beautiful user interfaces and has evolved into a deep expertise in modern frontend architectures, REST APIs, and database-driven systems.",
  
  longBio: "I believe in writing clean, maintainable code and staying up-to-date with the latest industry trends. When I'm not coding, I enjoy contributing to open-source projects, mentoring junior developers, and exploring new technologies. My goal is to build applications that not only solve problems but also provide exceptional user experiences.",
  
  focusAreas: [
    "React & Next.js Development",
    "Full Stack Web Applications",
    "UI/UX Design & Prototyping",
    "Performance Optimization",
    "API Integration & Architecture",
    "Database Design & Management",
  ],
};

// Stats
export const stats: Stat[] = [
  { id: 1, value: "3+", label: "Years Experience" },
  { id: 2, value: "50+", label: "Projects Completed" },
  { id: 3, value: "30+", label: "Happy Clients" },
  { id: 4, value: "15+", label: "Technologies" },
];

// Achievements
export const achievements: Achievement[] = [
  { id: 1, title: "Best Developer Award", description: "Recognized for outstanding contributions to open source" },
  { id: 2, title: "Hackathon Winner", description: "First place at TechCrunch Hackathon 2024" },
  { id: 3, title: "Certified Developer", description: "Meta Frontend Developer Certification" },
];

// Education
export const education: Education[] = [
  {
    id: 1,
    degree: "BS Software Engineering",
    institution: "COMSATS University Lahore",
    year: "2024 - Present",
    description: "Currently pursuing Bachelor's degree with focus on software architecture and system design.",
  },
  {
    id: 2,
    degree: "Intermediate",
    institution: "Chenab College Jhang",
    year: "2020 - 2022",
    description: "Completed pre-engineering with distinction.",
  },
];

// Experience
export const experience: Experience[] = [
  {
    id: 1,
    role: "Full Stack Developer",
    company: "Villaex Technologies",
    year: "2026 - Present",
    description: "Building scalable web applications with React, Next.js, and Node.js.",
  },
  {
    id: 2,
    role: "Full Stack Developer",
    company: "NexaVoxa AI",
    year: "2026 - Present",
    description: "Developing AI-powered solutions and integrating machine learning models.",
  },
  {
    id: 3,
    role: "Frontend Developer",
    company: "NYTE (Unfinished Project)",
    year: "2024-2025",
    description: "Built responsive user interfaces with modern React patterns.",
  },
];

// Skills
export const skills: Skill[] = [
  { id: 1, name: "HTML5", percentage: 92 },
  { id: 2, name: "CSS3", percentage: 88 },
  { id: 3, name: "JavaScript", percentage: 85 },
  { id: 4, name: "TypeScript", percentage: 80 },
  { id: 5, name: "React.js", percentage: 78 },
  { id: 6, name: "Next.js", percentage: 75 },
  { id: 7, name: "SQL", percentage: 85 },
  { id: 8, name: "MongoDB", percentage: 70 },
  { id: 9, name: "Node.js", percentage: 72 },
  { id: 10, name: "Express.js", percentage: 68 },
  { id: 11, name: "REST APIs", percentage: 75 },
  { id: 12, name: "C", percentage: 60 },
  { id: 13, name: "Java", percentage: 65 },
  { id: 14, name: "Data Structures", percentage: 70 },
  { id: 15, name: "Algorithms", percentage: 65 },
];

// Services
export const services: Service[] = [
  {
    id: 1,
    title: "Web Development",
    description: "Modern, responsive web applications built with React, Next.js, and cutting-edge frontend technologies.",
  },
  {
    id: 2,
    title: "UI/UX Design",
    description: "Intuitive, user-centered designs that combine aesthetics with seamless functionality.",
  },
  {
    id: 3,
    title: "API Development",
    description: "Scalable, secure RESTful APIs and microservices for robust backend architecture.",
  },
  {
    id: 4,
    title: "Database Solutions",
    description: "Efficient database design and management for optimal performance and scalability.",
  },
  {
    id: 5,
    title: "Performance Optimization",
    description: "Speed optimization, performance tuning, and best practices for blazing-fast applications.",
  },
  {
    id: 6,
    title: "Technical Consulting",
    description: "Expert guidance on technology strategy, architecture decisions, and best practices.",
  },
];

// Testimonials
export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "John Doe",
    role: "CTO, TechCorp",
    content: "Furqan is an exceptional developer who delivered our project ahead of schedule. His attention to detail and problem-solving skills are outstanding.",
  },
  {
    id: 2,
    name: "Jane Smith",
    role: "Product Manager, StartUp Inc",
    content: "Working with Furqan was a pleasure. He understood our requirements perfectly and built a solution that exceeded our expectations.",
  },
  {
    id: 3,
    name: "Alex Johnson",
    role: "Lead Developer, DevStudio",
    content: "Furqan's expertise in React and Next.js is impressive. He's a valuable asset to any development team.",
  },
];

// Contact
export const contactData: ContactData = {
  email: "furqan@example.com",
  phone: "+92 300 1234567",
  location: "Lahore, Pakistan",
  availability: "Available for freelance & full-time work",
};

// Projects
export const projects: Project[] = [
  {
    id: 1,
    order: 1,
    title: "AI-Powered Analytics Dashboard",
    category: "AI & Machine Learning",
    image: "/projects/pic.png",
    slug: "ai-analytics-dashboard",
    description: "A comprehensive analytics dashboard powered by machine learning algorithms that provides real-time insights and predictive analytics.",
    fullDescription: "This AI-powered analytics dashboard revolutionized how businesses view their data. It uses advanced machine learning algorithms to predict trends, identify anomalies, and provide actionable insights in real-time. The system processes millions of data points per second and presents them in an intuitive, user-friendly interface.",
    problem: "Businesses struggled to make sense of their vast amounts of data. Traditional analytics tools were slow, complex, and couldn't provide predictive insights.",
    solution: "Built a scalable analytics platform using React, Next.js, and Python microservices. Integrated ML models for real-time predictions and anomaly detection.",
    year: "2024",
    techStack: ["React", "Next.js", "Python", "TensorFlow", "PostgreSQL", "Redis", "Docker"],
    metrics: [
      { label: "Processing Speed", value: "2M+ data points/sec" },
      { label: "Prediction Accuracy", value: "94.7%" },
      { label: "Response Time", value: "< 100ms" },
      { label: "User Satisfaction", value: "4.8/5" },
    ],
    images: [
      "/projects/pic.png",
      "/projects/pic.png",
      "/projects/pic.png",
    ],
    videos: [
      "/projects/video.mp4",
    ],
  },
  {
    id: 2,
    order: 2,
    title: "E-Commerce Mobile App",
    category: "Mobile Development",
    image: "/projects/pic.png",
    slug: "ecommerce-mobile-app",
    description: "A feature-rich mobile e-commerce platform with real-time inventory, AI recommendations, and seamless payment integration.",
    fullDescription: "This mobile app transformed the online shopping experience with its intuitive design and powerful features. It includes real-time inventory management, AI-powered product recommendations, and seamless integration with multiple payment gateways.",
    problem: "Users wanted a seamless, fast, and personalized shopping experience. Existing apps were slow, had poor UI, and lacked personalization.",
    solution: "Developed a cross-platform mobile app using React Native. Implemented real-time sync, AI recommendations, and optimized for performance.",
    year: "2024",
    techStack: ["React Native", "Node.js", "GraphQL", "MongoDB", "Firebase", "Stripe"],
    metrics: [
      { label: "Downloads", value: "500K+" },
      { label: "Daily Active Users", value: "50K+" },
      { label: "Conversion Rate", value: "3.8%" },
      { label: "App Rating", value: "4.7/5" },
    ],
    images: [
      "/projects/pic.png",
      "/projects/pic.png",
      "/projects/pic.png",
    ],
    videos: [],
  },
  {
    id: 3,
    order: 3,
    title: "Real-Time Chat Application",
    category: "Web Development",
    image: "/projects/pic.png",
    slug: "real-time-chat-app",
    description: "A modern real-time messaging platform with end-to-end encryption, video calls, and group chat functionality.",
    fullDescription: "This real-time chat application provides secure, instant communication for teams and individuals. It features end-to-end encryption, high-quality video calls, and advanced group chat management capabilities.",
    problem: "Existing communication tools were either insecure, unreliable, or lacked essential features for modern teams.",
    solution: "Built a full-featured chat app using WebSockets for real-time communication. Implemented encryption, video calling, and seamless file sharing.",
    year: "2023",
    techStack: ["React", "Node.js", "WebSocket", "PostgreSQL", "Redis", "WebRTC"],
    metrics: [
      { label: "Messages Per Day", value: "1M+" },
      { label: "Active Users", value: "25K+" },
      { label: "Uptime", value: "99.99%" },
      { label: "Response Time", value: "< 50ms" },
    ],
    images: [
      "/projects/pic.png",
      "/projects/pic.png",
      "/projects/pic.png",
    ],
    videos: [],
  },
  {
    id: 4,
    order: 4,
    title: "Healthcare Management System",
    category: "Full Stack",
    image: "/projects/pic.png",
    slug: "healthcare-management-system",
    description: "A comprehensive healthcare management platform connecting patients, doctors, and administrators.",
    fullDescription: "This healthcare platform streamlines patient care by connecting all stakeholders in one unified system. It includes appointment scheduling, EHR management, prescription tracking, and telemedicine capabilities.",
    problem: "Healthcare providers struggled with fragmented systems that were inefficient and difficult to use.",
    solution: "Developed an integrated platform using Next.js and Node.js. Built features for scheduling, EHR, and telemedicine.",
    year: "2023",
    techStack: ["Next.js", "Node.js", "PostgreSQL", "Prisma", "Tailwind CSS", "Docker"],
    metrics: [
      { label: "Patients Served", value: "100K+" },
      { label: "Doctors", value: "500+" },
      { label: "Appointments/Month", value: "15K+" },
      { label: "Data Security", value: "HIPAA Compliant" },
    ],
    images: [
      "/projects/pic.png",
      "/projects/pic.png",
      "/projects/pic.png",
    ],
    videos: [],
  },
  {
    id: 5,
    order: 5,
    title: "AI Chatbot Assistant",
    category: "AI & Machine Learning",
    image: "/projects/pic.png",
    slug: "ai-chatbot-assistant",
    description: "Intelligent chatbot using NLP for automated customer support, lead generation, and user engagement.",
    fullDescription: "This AI chatbot assistant automates customer interactions with advanced natural language processing. It handles support queries, generates leads, and maintains user engagement 24/7.",
    problem: "Businesses couldn't provide 24/7 customer support and struggled with high response times.",
    solution: "Built an NLP-powered chatbot using Python and TensorFlow. Integrated with existing CRMs and support systems.",
    year: "2024",
    techStack: ["Python", "TensorFlow", "FastAPI", "PostgreSQL", "Redis", "React"],
    metrics: [
      { label: "User Interactions", value: "500K+/mo" },
      { label: "Resolution Rate", value: "87%" },
      { label: "Response Time", value: "< 2s" },
      { label: "Customer Satisfaction", value: "4.6/5" },
    ],
    images: [
      "/projects/pic.png",
      "/projects/pic.png",
      "/projects/pic.png",
    ],
    videos: [],
  },
  {
    id: 6,
    order: 6,
    title: "Financial Portfolio Tracker",
    category: "Web Development",
    image: "/projects/pic.png",
    slug: "financial-portfolio-tracker",
    description: "Real-time portfolio tracking platform with live market data, analytics, and investment insights.",
    fullDescription: "This financial portfolio tracker provides investors with real-time market data, advanced analytics, and personalized investment insights. It supports multiple asset classes and provides comprehensive performance tracking.",
    problem: "Investors needed a single platform to track diverse portfolios with real-time updates and insights.",
    solution: "Built using Next.js and Node.js with real-time WebSocket connections. Integrated with multiple financial APIs.",
    year: "2024",
    techStack: ["Next.js", "Node.js", "WebSocket", "PostgreSQL", "D3.js", "AWS"],
    metrics: [
      { label: "Assets Tracked", value: "$2B+" },
      { label: "User Portfolios", value: "50K+" },
      { label: "Data Points/Min", value: "1M+" },
      { label: "Platform Availability", value: "24/7/365" },
    ],
    images: [
      "/projects/pic.png",
      "/projects/pic.png",
      "/projects/pic.png",
    ],
    videos: [],
  },
];

// Get unique categories for filter
export const projectCategories: string[] = [...new Set(projects.map(p => p.category))].sort();