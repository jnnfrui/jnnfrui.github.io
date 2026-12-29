export const profile = {
  name: "Jennifer",
  fullName: "Jennifer Tan",
  tagline:
    "a computer science and digital humanities student and developer based in toronto",
  kaomoji: "੧(｡•ᴗ•｡)੭",
  email: "jenniferzhutan@gmail.com",
  github: "https://github.com/jnnfrui",
  linkedin: "https://www.linkedin.com/in/jnnfrtn",
  photo: "assets/images/profile.jpg",
  resume: "assets/images/resume.pdf",
};
export const defaultImage = "assets/images/default.png";
export const defaultImageCredit =
  "Picture of a gift created by my friend Blessy :)";

export const about = [
  "Hello! My name is jennifer (she/they) and I am currently a fourth year student attending the University of Toronto with a major in Computer Science and minors in Mathematics and Digital Humanities.",

  "I’m interested in research on the role technology has in amplifying systemic issues, and in what can be done to reduce that harm, especially for underrepresented communities.",

  "Outside of programming and designing, I can be found listening to music, attending art conventions, trying to learn a new hobby! ⸜(｡˃ ᵕ ˂ )⸝♡",
];

export const skills = [
  "JavaScript",
  "React.js",
  "React Native",
  "Node.js",
  "Express.js",
  "Django",
  "Python",
  "Java",
  "SQL",
  "PostgreSQL",
  "Docker",
  "Git",
  "Figma",
  "Tailwind CSS",
  "Redux",
  "Omeka",
  "ArcGIS StoryMaps",
  "Twine",
];

export const projects = [
  {
    title: "Retracing the Winters: 1977",
    type: "Digital humanities",
    start: "2026-11",
    dates: "Nov 2026 – Dec 2026 (ongoing)",
    description:
      "An interactive story built from the Winter Family Fonds at the U of T Archives, following a family’s 1970s sabbatical through Joan Elizabeth Winter’s diary entries.",
    tags: ["ArcGIS StoryMaps", "Archival research"],
    link: "https://storymaps.arcgis.com/stories/cec102fe327b440e9c6b6807b5016f90/",
    image: "assets/images/Retracing_the_winters.png",
    imageAlt: "Page 23-24 of Joan Winter's Travel Diary 1975-77",
    imageCredit:
      "Image source: University of Toronto Archives & Records Management Services ",
  },
  {
    title: "Multidisciplinary Engineering Capstone",
    type: "Technical",
    start: "2026-09",
    dates: "Sept 2026 – Apr 2027 (ongoing)",
    description:
      "A prototype to help pediatric cancer patients get through radiation therapy with less need for general anesthesia, grounded in research on its psychological effects.",
    tags: ["Research", "Prototyping"],
    image: defaultImage,
    imageCredit: defaultImageCredit,
  },
  {
    title: "Redeema",
    type: "Technical",
    start: "2025-09",
    dates: "Sept 2025 – Nov 2025",
    description:
      "A full-stack loyalty rewards program with user and data management, prototyped in Figma and built with a team of three.",
    tags: ["React.js", "Figma", "API"],
    link: "https://github.com/jnnfrui/reedema",
    image: "assets/images/Redeema-interface.png",
    imageAlt: "Interface of User Management page of Redeema",
    imageCredit: "Image source: Screenshot from project",
  },
  {
    title: "Repair2GO",
    type: "Technical",
    start: "2025-01",
    dates: "Jan 2025 – Apr 2025",
    description:
      "Low- and high-fidelity prototypes for a second-hand electronics platform created within a team of 6 that connects people with repair shops, shaped by surveys of target users.",
    tags: ["Figma", "User research"],
    image: "assets/images/Repair2go.png",
    imageAlt: "Interface of Checkout page of Repair2Go",
    imageCredit:
      "Image source: Screenshot from high fidelity prototype created by group members collaboratively.",
  },
  {
    title: "LGBTQ+ Archives in the USA",
    type: "Digital humanities",
    start: "2025-03",
    dates: "March 2025",
    description:
      "A geospatial digital archive documenting sites of LGBTQ resistance in the United States, built from primary and secondary sources.",
    tags: ["Omeka Neatline", "Oral Histories", "Metadata"],
    image: "assets/images/Stonewall-2012.jpg",
    imageAlt: "Image of the Stonewall Inn in 2012",
    imageCredit:
      "Image source: Daniel Case, CC BY-SA 3.0, via Wikimedia Commons",
  },
  {
    title: "Voice Synthesizers and AI Voices",
    type: "Digital humanities",
    start: "2025-01",
    dates: "Jan 2025 – Apr 2025",
    description:
      "An online exhibit on the history of synthetic voice technology and the ethics of AI voices, from accessibility benefits to voice cloning and deepfakes.",
    link: "https://dhminor.library.utoronto.ca/exhibits/show/voice-synthesizers-to-ai-voice",
    tags: ["Omeka", "AI ethics"],
  },
  {
    title: "Home Sweet Home",
    type: "Digital humanities",
    start: "2025-01",
    dates: "Jan 2025",
    description:
      "A choice-based interactive fiction about victim-blaming in gender-based crime cases and the illusion of victim “control”.",
    tags: ["Twine", "Interactive fiction"],
    link: "https://github.com/jnnfrui/home-sweet-home",
  },
  {
    title: "Toronto Art Spaces",
    type: "Digital humanities",
    start: "2024-09",
    dates: "Sept 2024 – Dec 2024",
    description:
      "An interactive StoryMap of independent and community art spaces across Toronto, informed by interviews with local art students.",
    tags: ["ArcGIS StoryMaps", "Interviews"],
    link: "https://storymaps.arcgis.com/stories/612b788638864dd3a9848c403ddc824e",
    image: "assets/images/Toronto.png",
    imageCredit: "CC BY-SA 4.0 Aaron Davis via Wikimedia Commons",
  },
  {
    title: "SMARTSudoku",
    type: "Technical",
    start: "2023-09",
    dates: "Sept 2023 – Nov 2023",
    description:
      "A Sudoku-inspired game that uses REST APIs to create a competitive board that plays against you.",
    image: "assets/images/smart sudoku.png",
    imageCredit: "Interface programmed and designed by team members.",
    tags: ["Java", "REST APIs", "Git"],
    link: "https://github.com/jnnfrui/SmartSudoku",
  },
  {
    title: "Hello Universe",
    type: "Technical",
    start: "2023-01",
    dates: "Jan 2023",
    description:
      "An educational app that teaches STEM subjects to young students and highlights the contributions of women in STEM.",
    tags: ["React Native", "Git"],
    link: "https://github.com/jnnfrui/HelloUniverse",
    image: "assets/images/hello-universe.png",
    imageCredit:
      "Design of App Proposal with avatar designed by Jennifer Tan and UI Design by Emily Kim",
  },
];

export const experience = [
  {
    role: "Full-Stack Web Developer",
    company: "University Health Network, Toronto",
    dates: "Sept 2026 – Present",
    summary:
      "Building and maintaining full-stack web apps, with a focus on managing site data and accessibility.",
    tags: ["WordPress"],
  },
  {
    role: "Junior Software Engineer Co-op",
    company: "Government of Canada, Toronto",
    dates: "May 2025 – Apr 2026",
    summary:
      "Built full-stack apps and an automated form-filling platform for modernizing radar operations. Earned the NAMD Impact Award.",
    tags: [
      "React.js",
      "Vite",
      "Django REST Framework",
      "Express.js",
      "Axios",
      "PostgreSQL",
      "Docker",
    ],
  },
  {
    role: "Web Development Workshop Lead (Volunteer)",
    company: "UofT Web Dev, Toronto",
    dates: "Sept 2024 – Apr 2025",
    summary:
      "Led workshops for 50–70 participants on building data-driven web apps.",
    tags: ["React.js", "Next.js", "JavaScript", "HTML/CSS"],
  },
  {
    role: "Technical Operations Engineer Co-op",
    company: "WizRobotics, Richmond Hill",
    dates: "May 2024 – Aug 2024",
    summary:
      "Built a lesson creation website with a micro front-end architecture and led a team of two developers.",
    tags: ["React.js", "Qiankun", "Express.js", "Axios", "Django"],
  },
  {
    role: "Front-End Developer Intern",
    company: "Canadian World Education, Richmond Hill",
    dates: "June 2023 – Aug 2023",
    summary:
      "Built interactive lessons that visualize student progress and engagement.",
    tags: ["React.js"],
  },
  {
    role: "STEM Instructor",
    company: "Wiz Robotics, Richmond Hill",
    dates: "Sept 2021 – Aug 2024",
    summary:
      "Taught Arduino, Java and Python, and redesigned the teacher onboarding system.",
    tags: ["Arduino", "Python", "Java"],
  },
];
