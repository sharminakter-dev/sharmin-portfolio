export type Project = {
  slug: string;
  name: string;
  isDemo?: boolean;
  image: string;
  techStack: string[];
  shortDescription: string;
  detailedDescription: string;
  liveUrl?: string;
  githubUrl?: string;
  challenges: string;
  futureImprovements: string;
  keyFeatures: string[];
};

export const projects: Project[] = [
  {
    slug: "devpulse",
    name: "DevPulse",
    image: "/images/projects/devpulse.jpg",
    techStack: [
      "Node.js",
      "Express.js",
      "TypeScript",
      "PostgreSQL",
      "JWT",
      "bcrypt",
    ],
    shortDescription:
      "An internal tech issue and feature tracker that lets software teams report bugs, suggest features, and coordinate resolutions.",
    detailedDescription:
      "DevPulse is a collaborative issue-tracking platform built for software teams to manage bugs and feature requests in one place. It implements a role-based system with two access levels: Contributors, who can register, create issues, view all reported issues, and update only the fields they're permitted to on their own open issues; and Maintainers, who have full control to update or delete any issue and independently manage its workflow status. The backend is built with a REST API on Express and TypeScript, backed by a PostgreSQL database with a schema for users and issues, and secured with JWT-based authentication, bcrypt password hashing, and middleware-level request validation.",
    liveUrl: "https://dev-pulse-blue.vercel.app/",
    githubUrl: "https://github.com/sharminakter-dev/dev-pulse",
    challenges:
      "Designing a permission model that cleanly separates what Contributors and Maintainers can each do was one of the trickier parts of this project — making sure a Contributor could manage their own issues without being able to touch anyone else's required careful middleware-level checks rather than just hiding buttons in the UI. Writing raw parameterized SQL queries (instead of an ORM) also meant being extra deliberate about query structure to avoid SQL injection while keeping the queries efficient.",
    futureImprovements:
      "Planned improvements include adding real-time notifications when an issue's status changes, comment threads on individual issues for team discussion, and an activity log so Maintainers can audit who changed what and when.",
    keyFeatures: [
      "JWT-based authentication with secure bcrypt password hashing",
      "Role-based access control distinguishing Contributors from Maintainers",
      "Full CRUD on issues with filtering by type, status, and sort order",
      "Parameterized raw SQL queries against a structured PostgreSQL schema",
      "Middleware-based request validation on all protected routes",
    ],
  },
  {
    slug: "demo-project-two",
    name: "Demo Project",
    isDemo: true,
    image: "/images/projects/demo-project-two.jpg",
    techStack: ["React", "Next.js", "Tailwind CSS"],
    shortDescription:
      "A placeholder project slot, reserved for an upcoming real project.",
    detailedDescription:
      "This card is a placeholder. It's shown here to keep the portfolio's layout complete while a real project is finished and added in its place — nothing shown in this card reflects an actual deployed product.",
    challenges:
      "Not applicable — this is a placeholder slot, not a completed project.",
    futureImprovements:
      "Will be replaced with a real, deployed project soon.",
    keyFeatures: ["Reserved slot for a future real-world project"],
  },
  {
    slug: "demo-project-three",
    name: "Demo Project",
    isDemo: true,
    image: "/images/projects/demo-project-three.jpg",
    techStack: ["Node.js", "Express", "MongoDB"],
    shortDescription:
      "A placeholder project slot, reserved for an upcoming real project.",
    detailedDescription:
      "This card is a placeholder. It's shown here to keep the portfolio's layout complete while a real project is finished and added in its place — nothing shown in this card reflects an actual deployed product.",
    challenges:
      "Not applicable — this is a placeholder slot, not a completed project.",
    futureImprovements:
      "Will be replaced with a real, deployed project soon.",
    keyFeatures: ["Reserved slot for a future real-world project"],
  },
];
