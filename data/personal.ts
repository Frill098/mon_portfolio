import { PersonalInfo, SocialLink, Statistic } from '@/lib/types';

export const personalInfo: PersonalInfo = {
  fullName: "Déo-Gratias DAGA",
  role: "Développeur Full Stack Junior",
  catchphrase: "Je conçois, je pilote, je livre — de l'idée au produit en production.",
  avatar: "/images/avatar.webp",
  cvUrl: "/cv/CV_Deo-Gratias_DAGA_Dev.pdf",
};

export const socialLinks: SocialLink[] = [
  { platform: "github",   url: "https://github.com/Frill098" },
  { platform: "linkedin", url: "https://www.linkedin.com/in/d%C3%A9o-daga-837266378/" },
];

export const biography = [
  "Développeur Full Stack Junior, diplômé en Génie Logiciel, j'ai conçu et livré plusieurs applications web (marketplace, gestion de stock, plateforme académique). Je fais le lien entre les besoins métier et l'exécution technique.",
  "À l'aise avec les méthodes Agile/Scrum, Laravel, React, Next.js et le déploiement cloud. Passionné par l'architecture propre, les livraisons dans les délais et l'amélioration continue.",
  "Basé à Abomey-Calavi, Bénin · Disponible pour des missions freelance et des collaborations à distance.",
];

export const aboutStats: Statistic[] = [
  { label: "Applications livrées",    value: "3+" },
  { label: "Technologies maîtrisées", value: "15+" },
  { label: "Années de formation",     value: "3" },
];
