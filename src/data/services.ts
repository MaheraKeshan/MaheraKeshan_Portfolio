export type ServiceIcon = "globe" | "smartphone" | "bot" | "monitor-smartphone";

export interface Service {
  title: string;
  description: string;
  icon: ServiceIcon;
}

export const services: Service[] = [
  {
    title: "Full-Stack Web Development",
    description:
      "Building fast, SEO-friendly, and highly interactive web applications using Next.js and modern frameworks.",
    icon: "globe",
  },
  {
    title: "Mobile App Development",
    description:
      "Building cross-platform mobile applications using React Native and Expo for iOS and Android.",
    icon: "smartphone",
  },
  {
    title: "Bot Automation & AI",
    description:
      "Developing intelligent Discord bots, workflows, and automated systems to scale communities and save time.",
    icon: "bot",
  },
  {
    title: "SaaS & Desktop Apps",
    description:
      "Architecting scalable backend systems and cross-platform desktop applications for robust enterprise needs.",
    icon: "monitor-smartphone",
  },
];
