export type NavLink = {
  href: string;
  label: string;
};

export const navLinks: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/certifications", label: "Certifications" },
  { href: "/other-work", label: "Other work" },
];

export type CardItem = {
  heading: string;
  subheading: string;
  description: string;
  initials: string;
  color: string;
};

export const experience: CardItem[] = [
  {
    heading: "Software Engineer | Manhattan Associates @ Atlanta, GA",
    subheading: "Aug 2025 - Jun 2026",
    description:
      "I was a backend Software Engineer in the Labor Management team, focusing on delivering labor and yard management warehouse solutions alongside experienced engineers and business stakeholders. Working primarily in Java/Spring Boot, I designed and maintained relational database entities and RESTful APIs to support customer-driven capabilities within the Manhattan Active supply chain management platform. Additionally, I executed regression tests during release candidate and end-of-quarter cycles to ensure production-ready functionality. I applied my university programming knowledge to production-grade systems and developed an understanding of the labor management architecture to become a better developer, tester, and problem solver. I developed effective communication and time management skills to become a better professional.",
    initials: "MA",
    color: "bg-zinc-900",
  },
  {
    heading: "Software Engineering Intern | USAA @ Plano, TX",
    subheading: "May 2024 - Jul 2024",
    description:
      "I was an intern in the Claims - Recovery team, working in Product Observability. I built telemetry dashboards on Datadog to monitor the performance of and detect any statistical performance anomalies in USAA’s GuideWire ClaimCenter’s microservices. This boosted overall team proactivity by enabling my team to identify potential system issues faster. This opportunity also introduced me to technical documentation, in which I documented the microservice interactions within the ClaimCenter application to gain an understanding of the system architecture.",
    initials: "USAA",
    color: "bg-blue-950",
  },
  {
    heading: "Software Engineering Intern | Fidelity Investments @ Westlake, TX",
    subheading: "Jun 2023 - Aug 2023",
    description:
      "I was introduced to corporate software development processes - including DevOps CI/CD via Jenkins, security vulnerabilities in Kubernetes and Principle of Least Privilege (PoLP), and agile - in my first internship.",
    initials: "FI",
    color: "bg-green-700",
  },
];

export const projects: CardItem[] = [
  {
    heading: "AI-Powered Personal Portfolio | Jun 2026 - Present",
    subheading: "Figma • TypeScript • Next.js • Python • FastAPI • Claude Code • GitHub Copilot",
    description:
      "I’m developing an AI-powered portfolio that utilizes a retrieval-augmented generation (RAG) assistant that answers users’ questions about my professional experience. I develop the webpage content, style, and behavior with Figma and Next.js, a React-based frontend framework. I implement the RAG assistant with FastAPI, a Python-based backend framework. I design a modular client-server architecture to effectively integrate and build the application. I deploy the application on Vercel via an automated workflow from GitHub that enables continuous integration and delivery of new features.",
    initials: "PP",
    color: "bg-sky-500",
  },
  {
    heading: "Emergency360 | Aug 2024 - Dec 2024",
    subheading: "PHP • MySQL",
    description:
      "I collaborated on this UTDesign senior project with other computer science seniors to increase campus access to fire safety resources and train users to properly evacuate during real fire emergencies. I was a backend developer, writing PHP scripts that communicate with a MySQL database and return an HTTP response to the client. For example, when a UT Dallas student, staff, or faculty member logs in to complete fire safety simulations, PHP sends a response to the user verifying their info.",
    initials: "E360",
    color: "bg-orange-600",
  },
];

export const otherWork: CardItem[] = [
  {
    heading: "Google Business Analytics Case Competition | Mar 2025",
    subheading: "Business Analytics • Data Analytics",
    description:
      "",
    initials: "G",
    color: "bg-sky-500",
  },
];

export const certifications: CardItem[] = [
  {
    heading: "AWS Certified Cloud Practitioner",
    subheading: "Amazon Web Services | Issued May 2025; Expires May 2028",
    description:
      "This certification demonstrates my knowledge of cloud computing concepts, AWS services, security, architecture, pricing, and support. It validates my ability to effectively use AWS cloud services and solutions.",
    initials: "AWS",
    color: "bg-orange-500",
  }
];

export const aboutMe =
  "I’m a Software Engineer who enjoys building scalable software solutions to solve challenging business problems. In my recent role at Manhattan Associates, I developed labor and yard management features for an enterprise supply chain management platform and worked closely with other engineers and business stakeholders to deliver customer-driven enhancements. I’m seeking full-time software or data-focused roles to apply my technical skills and continue building impactful technology solutions. Let's connect!";
