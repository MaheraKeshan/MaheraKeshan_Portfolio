export type ServiceIcon = "globe" | "smartphone" | "bot" | "monitor-smartphone";

export interface Service {
  title: string;
  description: string;
  icon: ServiceIcon;
}
