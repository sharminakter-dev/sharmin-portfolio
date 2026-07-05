export type Skill = {
  name: string;
  icon: string; // simple-icons slug, rendered via cdn.simpleicons.org
  color: string; // brand hex, used for icon tint
};

export type SkillCategory = {
  category: string;
  skills: Skill[];
};

export const skillCategories: SkillCategory[] = [
  {
    category: "Programming Languages",
    skills: [
      { name: "JavaScript", icon: "javascript", color: "F7DF1E" },
      { name: "TypeScript", icon: "typescript", color: "3178C6" },
      { name: "Python", icon: "python", color: "3776AB" },
      { name: "C", icon: "c", color: "A8B9CC" },
      { name: "C++", icon: "cplusplus", color: "00599C" },
    ],
  },
  {
    category: "Frontend",
    skills: [
      { name: "HTML5", icon: "html5", color: "E34F26" },
      { name: "CSS3", icon: "css3", color: "1572B6" },
      { name: "Tailwind CSS", icon: "tailwindcss", color: "06B6D4" },
      { name: "React", icon: "react", color: "61DAFB" },
      { name: "Next.js", icon: "nextdotjs", color: "888888" },
    ],
  },
  {
    category: "Backend",
    skills: [
      { name: "Node.js", icon: "nodedotjs", color: "5FA04E" },
      { name: "Express", icon: "express", color: "888888" },
    ],
  },
  {
    category: "Database",
    skills: [
      { name: "MySQL", icon: "mysql", color: "4479A1" },
      { name: "MongoDB", icon: "mongodb", color: "47A248" },
      { name: "PostgreSQL", icon: "postgresql", color: "4169E1" },
      { name: "Prisma", icon: "prisma", color: "888888" },
    ],
  },
  {
    category: "Version Control",
    skills: [
      { name: "Git", icon: "git", color: "F05032" },
      { name: "GitHub", icon: "github", color: "888888" },
    ],
  },
  {
    category: "Tools & Technologies",
    skills: [
      { name: "Postman", icon: "postman", color: "FF6C37" },
      { name: "npm", icon: "npm", color: "CB3837" },
    ],
  },
];
