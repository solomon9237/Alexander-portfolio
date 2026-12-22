/**
 * Everything the site says lives in this file.
 * Edit text here, commit, and the site rebuilds itself.
 */

export type ProjectStatus = "Concept" | "In development" | "Academic project" | "Completed";

export interface ProjectLink {
  label: string;
  href: string;
}

export interface ProjectBuild {
  name: string;
  status: ProjectStatus;
  text: string;
  tech: string[];
  links: ProjectLink[];
}

export interface Project {
  /** Used in the page address: /projects/<slug>/ */
  slug: string;
  name: string;
  status: ProjectStatus;
  /** One sentence for the card on the home page. */
  summary: string;
  /** Paragraphs for the project's own page. */
  overview: string[];
  /** An honest line about what exists today. */
  standing: string;
  featuresTitle: string;
  features: string[];
  tech: string[];
  links: ProjectLink[];
  /** Smaller builds listed on the project's page. */
  builds?: ProjectBuild[];
  /** Built-in artwork. */
  art: "cycle" | "studio" | "phishing" | "web";
  /** Optional screenshot in public/images, e.g. "asu-cycle.webp". Replaces the artwork. */
  image?: string;
}

export const person = {
  name: "Alexander Solomon Ushahemba",
  shortName: "Alexander Solomon",
  brand: "ASU.TECH",
  headline: ["Building Digital Experiences.", "Engineering Tomorrow."],
  intro:
    "I’m Alexander Solomon Ushahemba, a Computer Science student, aspiring Software Engineer, and technology enthusiast passionate about building innovative digital solutions through software engineering, cybersecurity, artificial intelligence, and creative technology.",
  goal: "Building innovative digital solutions through software engineering, artificial intelligence, cybersecurity, and creative technology.",
  tagline: "Engineering Ideas Into Digital Reality.",
  portraitAlt: "Portrait of Alexander Solomon Ushahemba",
};

export const socials = [
  { id: "github", label: "GitHub", href: "https://github.com/solomon9237" },
  { id: "linkedin", label: "LinkedIn", href: "https://linkedin.com/in/Solomonalexander47" },
  { id: "instagram", label: "Instagram", href: "https://instagram.com/Solomon_Graphix" },
  { id: "whatsapp", label: "WhatsApp", href: "https://wa.me/2348067854147" },
] as const;

/**
 * Web3Forms access key for the contact form. It only lets the form send to your inbox
 * and is meant to be public. Leave it as "" to use WhatsApp instead.
 */
export const contactFormKey = "d9e3a187-e307-461e-a650-c1d537d76445";

/** Used when the email service is not connected. Digits only, with country code. */
export const whatsappNumber = "2348067854147";

export const nav = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "certifications", label: "Certifications" },
  { id: "services", label: "Services" },
  { id: "contact", label: "Contact" },
];

export const about = {
  paragraphs: [
    "I’m a passionate technology enthusiast and second-year Computer Science student at MIVA Open University. My interests span software engineering, cybersecurity, artificial intelligence, networking, graphics design, and digital innovation.",
    "I enjoy exploring emerging technologies, developing digital products, solving problems, and turning creative ideas into practical solutions. My journey combines academic learning, independent development, creative experimentation, and continuous professional growth.",
    "My ambition is to become a highly skilled software engineer, building technology that makes a real difference for individuals, businesses, and organisations.",
  ],
  facts: [
    { label: "Studying", value: "B.Sc. Computer Science, MIVA Open University" },
    { label: "Level", value: "200 Level, second year" },
    { label: "Interests", value: "Software engineering, cybersecurity, AI, networking, graphics design" },
    { label: "Also working as", value: "Prompt engineer, AI content creator, graphics designer" },
    { label: "Working towards", value: "A career in software engineering" },
  ],
};

export interface SkillGroup {
  id: "software" | "security" | "network" | "ai" | "design" | "business";
  title: string;
  skills: { name: string; note?: string }[];
}

/**
 * Your own rating for each skill, 0 to 100. A skill shows a percentage and a
 * loading bar once it is listed here, using exactly the same name as below.
 * Example:  Java: 95, "Git and GitHub": 80,
 */
export const skillLevels: Record<string, number> = {
  "Python": 65,
  "Java": 70,
  "HTML5": 98,
  "CSS3": 97,
  "JavaScript": 92,
  "Responsive web development": 98,
  "Frontend development": 85,
  "Backend development": 45,
  "Application development": 55,
  "Git and GitHub": 75,
  "Visual Studio Code": 85,
  "API integration": 75,
  "Database concepts": 65,
};

const list = (...names: string[]) => names.map((name) => ({ name }));

export const skillGroups: SkillGroup[] = [
  {
    id: "software",
    title: "Software engineering and development",
    skills: [
      ...list("Python", "Java", "HTML5", "CSS3", "JavaScript", "Responsive web development", "Frontend development"),
      { name: "Backend development", note: "learning" },
      ...list("Application development", "Git and GitHub", "Visual Studio Code", "API integration", "Database concepts"),
    ],
  },
  {
    id: "security",
    title: "Cybersecurity",
    skills: list("Cybersecurity fundamentals", "Introduction to Cybersecurity", "Fraud detection concepts", "Phishing detection", "Web security awareness", "Digital security", "Network security fundamentals"),
  },
  {
    id: "network",
    title: "Networking",
    skills: list("Computer networking fundamentals", "Network infrastructure concepts", "Networking technologies", "Cisco Networking Academy learning"),
  },
  {
    id: "ai",
    title: "Artificial intelligence",
    skills: list("AI content creation", "AI image generation", "AI prompt engineering", "AI workflow design", "AI-assisted development", "Generative AI", "AI creative solutions"),
  },
  {
    id: "design",
    title: "Graphics and creative design",
    skills: list("Professional graphics design", "Digital branding", "Social media design", "Photo editing", "Visual communication", "Creative direction"),
  },
  {
    id: "business",
    title: "Digital business and content",
    skills: list("Social media management", "Facebook and Instagram business pages", "Digital marketing", "Content strategy", "Brand development", "Creative content production"),
  },
];

/** To add a project, copy one block, change the text and give it a new slug. */
export const projects: Project[] = [
  {
    slug: "asu-cycle",
    name: "ASU.CYCLE",
    status: "In development",
    summary: "An entertainment-focused social platform that brings feeds, short videos, stories and live streaming into one place.",
    overview: [
      "ASU.CYCLE is an entertainment-focused social networking platform inspired by modern social media experiences. The idea is one place where people can watch, post, chat and find their communities.",
      "I’m designing it one module at a time, starting with accounts, so each part works properly before the next one begins.",
    ],
    standing: "In development and not yet public. The features below describe the full concept, not a finished product.",
    featuresTitle: "Planned features",
    features: ["User authentication", "User profiles", "Social feeds", "Short videos", "Stories", "Live streaming", "Messaging", "Communities", "Notifications", "Search", "AI-powered recommendations"],
    tech: ["React Native", "Expo", "Supabase"],
    links: [],
    art: "cycle",
  },
  {
    slug: "asustudio",
    name: "ASUSTUDIO",
    status: "In development",
    summary: "An AI image generation platform for Nollywood creators, filmmakers, content creators and digital storytellers.",
    overview: [
      "ASUSTUDIO is an AI-powered image generation platform made with Nollywood in mind. It helps filmmakers and digital storytellers see a scene, a character or a poster idea before spending money on production.",
      "A creator can start from a written description or from an existing picture, choose the shape they need, and keep the results in a gallery.",
    ],
    standing: "In development. There is no public version to try at the moment.",
    featuresTitle: "Features",
    features: ["Text-to-image generation", "Image-to-image generation", "Multiple aspect ratios", "AI creative workflows", "Image gallery", "Media downloads"],
    tech: ["JavaScript", "HTML5 and CSS3", "Node.js", "Express", "Generative image APIs"],
    links: [],
    art: "studio",
  },
  {
    slug: "fraud-phishing-detection",
    name: "AI-Powered Fraud and Phishing Detection System",
    status: "Academic project",
    summary: "A software engineering project that looks for suspicious URLs and potentially fraudulent messages.",
    overview: [
      "This academic software engineering project focuses on detecting suspicious URLs and potentially fraudulent messages, using Python and artificial intelligence techniques.",
      "Phishing works because a bad link or message looks ordinary at a glance. The project studies the signals that give it away, and how software can flag them before someone clicks.",
    ],
    standing: "Academic project. No accuracy figures are published here, and it is not a commercial security product.",
    featuresTitle: "Focus areas",
    features: ["Suspicious URL detection", "Fraudulent message detection", "Phishing warning signs", "Applying AI techniques in Python"],
    tech: ["Python", "Artificial intelligence techniques"],
    links: [],
    art: "phishing",
  },
  {
    slug: "web-development",
    name: "Personal Web Development Projects",
    status: "In development",
    summary: "Websites, apps and coursework I’ve built while learning, with links to the live pages and source code.",
    overview: [
      "A growing collection of smaller builds. Each one taught me something specific, from saving data in the browser to signing users in and modelling hardware logic.",
    ],
    standing: "This collection grows as I build. Each entry shows its own status.",
    featuresTitle: "What they cover",
    features: ["Responsive layouts", "Browser storage", "Form validation", "User sign-in", "API integration", "Digital logic"],
    tech: ["HTML5", "CSS3", "JavaScript", "Java", "Node.js"],
    links: [],
    builds: [
      {
        name: "SaveTrack",
        status: "In development",
        text: "A savings tracker demo with goals, deposits and streaks. Data stays on your device and no real money moves.",
        tech: ["HTML5", "CSS3", "JavaScript"],
        links: [
          { label: "Open SaveTrack", href: "https://solomon9237.github.io/Savetracker/" },
          { label: "Source code", href: "https://github.com/solomon9237/Savetracker" },
        ],
      },
      {
        name: "ASUfilms",
        status: "In development",
        text: "A web app that turns a written idea into a short AI-generated video, with user accounts.",
        tech: ["JavaScript", "Node.js", "Express", "Supabase"],
        links: [
          { label: "Open ASUfilms", href: "https://solomon9237.github.io/Asufilms/" },
          { label: "Source code", href: "https://github.com/solomon9237/Asufilms" },
        ],
      },
      {
        name: "Smart Water Tank",
        status: "Academic project",
        text: "A digital logic circuit that monitors water level and controls a pump, with a matching Java simulation.",
        tech: ["Logisim-evolution", "Java"],
        links: [
          { label: "Circuit", href: "https://github.com/solomon9237/SmartWaterTank" },
          { label: "Java simulation", href: "https://github.com/solomon9237/COS211Lab" },
        ],
      },
      {
        name: "First portfolio",
        status: "Academic project",
        text: "My web development coursework: a one-page portfolio with a task planner and form validation, built without frameworks.",
        tech: ["HTML5", "CSS3", "JavaScript"],
        links: [
          { label: "Open the site", href: "https://solomon9237.github.io/Miva.solomon/" },
          { label: "Source code", href: "https://github.com/solomon9237/Miva.solomon" },
        ],
      },
    ],
    art: "web",
  },
];

export const education = {
  school: "MIVA Open University",
  degree: "Bachelor of Science (B.Sc.) in Computer Science",
  statement:
    "I’m committed to building strong foundations in programming, software engineering, computer systems, networking, and emerging technologies, because everything I want to create depends on them.",
  levels: [
    { title: "200 Level, second year", status: "Currently studying", current: true, text: "Going deeper into programming, digital logic and computer systems, including lab work in Java." },
    { title: "100 Level, first year", status: "Foundation year", current: false, text: "First steps in programming with Python and web development with HTML, CSS and JavaScript." },
  ],
};

export interface Certification {
  /** The certificate picture is public/certificates/<id>.webp, .jpg or .png. */
  id: string;
  title: string;
  issuer: string;
  text: string;
  /** Completion date, only as printed on the certificate. */
  date?: string;
}

export const certifications: Certification[] = [
  {
    id: "modern-ai",
    title: "Introduction to Modern AI",
    issuer: "Cisco Networking Academy",
    text: "How today’s AI works, and where it is useful in practice.",
    date: "6 July 2026",
  },
  {
    id: "networking-basics",
    title: "Networking Basics",
    issuer: "Cisco Networking Academy",
    text: "How devices connect and communicate across a network.",
    date: "1 July 2026",
  },
  {
    id: "cyber-security",
    title: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    text: "Core ideas behind protecting people, devices and networks online.",
    date: "6 June 2026",
  },
];

export const services = [
  { id: "web", title: "Website development", text: "Fast, responsive websites that look right on every screen." },
  { id: "software", title: "Software development", text: "Practical applications built around the problem you need solved." },
  { id: "graphics", title: "Graphics design", text: "Flyers, posters and visuals that make your message clear." },
  { id: "image", title: "AI image generation", text: "Custom images for stories, campaigns and film concepts." },
  { id: "content", title: "AI content creation", text: "Visual and written content made with AI, then refined by hand." },
  { id: "prompt", title: "Prompt engineering", text: "Prompts that give your team reliable results from AI tools." },
  { id: "social", title: "Social media graphics", text: "Consistent post designs sized for each platform." },
  { id: "brand", title: "Digital branding", text: "Logos, colours and type that make your business recognisable." },
  { id: "manage", title: "Social media management", text: "Planning, posting and upkeep for Facebook and Instagram pages." },
  { id: "creative", title: "Creative technology solutions", text: "Projects where design, code and AI need to work together." },
];

export const journey = [
  { title: "Software development", text: "From first Python exercises to web apps with accounts and saved data. I’m now strengthening my backend skills." },
  { title: "Cybersecurity", text: "Cisco’s introductory course gave me the foundations. My fraud and phishing project puts them to work." },
  { title: "Artificial intelligence", text: "I use AI to create, and I build with it too. ASUSTUDIO brings both together for storytellers." },
  { title: "Creative design", text: "Graphics, branding and photo editing taught me to care about how a product looks and feels." },
  { title: "Digital innovation", text: "ASU.TECH is where these skills meet, and where new ideas become things people can use." },
];
