export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.jyotsnajha.com.np";

export const profile = {
  name: "Jyotsna Jha",
  title: "Software Engineer",
  location: "Kathmandu, Nepal",
  email: "jyotsna.jha003@gmail.com",
  resume: "/Jyotsna-Jha-Resume.pdf",
  headline:
    "I build computer vision software, from the camera stream to the screen people use.",
  description:
    "Full-stack developer at The Layman AI, working with React, TypeScript, Next.js and Python.",
} as const;

export const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/jyotsna-jha-655596250/" },
  { label: "GitHub", href: "https://github.com/jyotsna-jha" },
] as const;

/** Shown in the footer. Leave empty to hide the X icon. */
export const xProfile: string = "https://x.com/JyotsnaJha45896";

export const navigation = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Experience", id: "experience" },
  { label: "Projects", id: "projects" },
  { label: "Skills", id: "skills" },
  { label: "Contact", id: "contact" },
] as const;

export const about = {
  heading: "Most of my work sits between a trained model and the person who has to use it.",
  paragraphs: [
    "I have more than two years of production experience across the stack. At The Layman AI I work on a desktop platform where people annotate their own images, train a detection model and run it on live cameras.",
    "One week that means RTSP streams and camera control. Another, it means moving model training into background jobs, or building the annotation screen itself. I like problems that cross those boundaries, because the interface, the API and the model all have to agree before anything is useful.",
    "I started on the frontend, shipping Angular and React applications, and moved towards Python services as the products needed them. I care about clean architecture, tested code and software that makes it to production.",
  ],
} as const;

/** Card titles for the three about paragraphs, in the same order. */
export const aboutCards = [
  { label: "What I do", title: "Full-stack, on one product" },
  { label: "Day to day", title: "Camera to interface" },
  { label: "Where I started", title: "Frontend first" },
] as const;

export type Role = {
  company: string;
  position: string;
  period: string;
  place: string;
  summary: string;
  contributions: readonly string[];
  stack: readonly string[];
};

export const experience: readonly Role[] = [
  {
    company: "The Layman AI",
    position: "Full-Stack Developer",
    period: "Jan 2026 – Present",
    place: "Remote",
    summary:
      "Building desktop computer vision software for image annotation, YOLO model training and real-time detection on IP and PTZ cameras.",
    contributions: [
      "Developed a conversational assistant for building and deploying vision models through chat, with SAM2 and YOLOE handling automated video annotation.",
      "Engineered real-time camera streaming and PTZ control over Hikvision ISAPI and RTSP, alongside concurrent video processing.",
      "Built the backend services for asynchronous training, dataset processing and video streaming.",
      "Developed the company website in React, TypeScript and Tailwind CSS.",
    ],
    stack: ["React", "Next.js", "Tauri", "FastAPI", "Celery", "Redis", "PostgreSQL", "Docker"],
  },
  {
    company: "Builderlytics",
    position: "Frontend Developer",
    period: "Sept 2024 – Dec 2025",
    place: "Remote",
    summary:
      "Shipped production Angular applications and the internal tools around an image and video analysis product.",
    contributions: [
      "Delivered Angular 18 and PrimeNG applications on REST APIs, making user interactions 30% faster.",
      "Integrated AI models for real-time image and video analysis, cutting manual effort by 40%.",
      "Built an annotation platform used to train AI on more than 1,000 images, and SQL-backed dashboards that made reporting 25% more efficient.",
    ],
    stack: ["Angular 18", "TypeScript", "PrimeNG", "SQL"],
  },
];

export type Project = {
  name: string;
  description: string;
  contribution: string;
  stack: readonly string[];
  link?: { label: string; href: string };
  note?: string;
};

export const projects = {
  vision: {
    name: "Computer vision platform",
    description:
      "A desktop platform that takes a team from raw footage to a working detector: annotate images, train a YOLO model, then count objects and raise alerts when something enters a region of interest.",
    contribution:
      "I work across the React and Tauri app, the FastAPI services and the camera layer. I also developed an assistant that lets people build and deploy a vision model by chatting.",
    stack: ["React", "Tauri", "FastAPI", "YOLO", "SAM2", "YOLOE", "Celery", "Redis"],
    note: "Private product. The drawing illustrates the workflow.",
  },
  layman: {
    name: "The Layman AI website",
    description:
      "The company site, plus Layman Tools: more than 20 free tools that run in the browser, including AI background removal and image OCR.",
    contribution:
      "I developed and deployed the site, and built its admin CMS with JWT authentication for blogs, careers and job applications.",
    stack: ["React", "Tailwind CSS", "Node.js"],
    link: { label: "Visit thelayman.ai", href: "https://thelayman.ai/" },
  },
  curry: {
    name: "Curry Bar and Grill",
    description:
      "A full-stack restaurant website with a searchable menu, reservations and managed content, built to work at every screen size.",
    contribution:
      "I built and deployed it end to end: the responsive interface, the REST APIs behind the menu, contact form and reservations, and the PostgreSQL database.",
    stack: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL"],
    link: { label: "Visit currybarandgrill.com", href: "https://currybarandgrill.com/" },
  },
} as const satisfies Record<string, Project>;

export const skills = [
  { group: "Frontend", items: ["React", "Next.js", "Angular", "Tailwind CSS", "Redux Toolkit", "Framer Motion", "PrimeNG"] },
  { group: "Backend", items: ["FastAPI", "Node.js", "Express", "REST APIs", "Celery", "RabbitMQ"] },
  { group: "Databases", items: ["PostgreSQL", "MySQL", "MongoDB", "Redis"] },
  { group: "AI and computer vision", items: ["YOLO", "SAM2", "YOLOE", "OpenCV", "Image and video"] },
  { group: "Languages", items: ["TypeScript", "JavaScript", "Python", "C", "C++"] },
  { group: "Tools and practices", items: ["Git", "GitHub", "GitLab", "Docker", "Tauri", "Postman", "Clean architecture", "Testing"] },
] as const;

export const education = {
  degree: "B.E. in Electronics, Communication and Information Engineering",
  school: "IOE, Thapathali Campus, Kathmandu",
  period: "2021 – 2025",
  result: "70%",
} as const;

export const certification = {
  name: "Frontend Developer Certificate",
  period: "Feb 2024",
  detail:
    "For improving the performance and design of the campus website, used by more than 2,000 students and faculty.",
  href: "https://drive.google.com/file/d/14ksCR4L1uENBI5ZQ9wH_zuI2VgTkC5Vn/view?usp=sharing",
} as const;
