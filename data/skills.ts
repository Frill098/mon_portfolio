import { SkillCategory } from '@/lib/types';

export const skillCategories: SkillCategory[] = [
  {
    title: "Gestion de projet",
    skills: [
      { name: "Agile / Scrum" },
      { name: "Jira" },
      { name: "Trello" },
      { name: "Roadmap produit" },
    ],
  },
  {
    title: "Back-end",
    skills: [
      { name: "PHP / Laravel" },
      { name: "Node.js" },
      { name: "Python" },
      { name: "MySQL" },
      { name: "PostgreSQL" },
      { name: "API REST" },
    ],
  },
  {
    title: "Front-end & Mobile",
    skills: [
      { name: "JavaScript (ES6+)" },
      { name: "React.js" },
      { name: "Next.js" },
      { name: "TypeScript" },
      { name: "Tailwind CSS" },
      { name: "WordPress" },
      { name: "React Native" },
      { name: "Flutter" },
      { name: "Kotlin" },
    ],
  },
  {
    title: "DevOps & Design",
    skills: [
      { name: "Git / GitHub" },
      { name: "GitHub Actions (CI/CD)" },
      { name: "AWS EC2 / S3" },
      { name: "Docker" },
      { name: "Figma" },
      { name: "Photoshop" },
    ],
  },
  {
    title: "Réseaux & Support",
    skills: [
      { name: "TCP/IP" },
      { name: "DNS / DHCP" },
      { name: "Sécurité réseau" },
      { name: "Linux / Windows Server" },
      { name: "Diagnostic matériel/logiciel" },
      { name: "Installation OS" },
      { name: "Virtualisation (VirtualBox)" },
      { name: "C / C++" },
    ],
  },
];
