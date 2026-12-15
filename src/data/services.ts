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
      "Building responsive, scalable web applications with React, Next.js, Node.js and clean RESTful APIs — from database to polished UI.",
    icon: "globe",
  },
  {
    title: "AI & NLP Integration",
    description:
      "Adding AI-powered features to products: intent detection, confidence scoring, LangChain workflows and Hugging Face API integrations.",
    icon: "bot",
  },
  {
    title: "Backend & API Development",
    description:
      "Engineering secure server-side systems with Express.js and ASP.NET MVC — role-based access control, rate limiting and reliable data flows.",
    icon: "monitor-smartphone",
  },
  {
    title: "Databases & Automated Testing",
    description:
      "Modelling data in SQL and NoSQL stores (MongoDB, MySQL, SQLite, Redis) and keeping it trustworthy with automated test suites and CI.",
    icon: "smartphone",
  },
];
