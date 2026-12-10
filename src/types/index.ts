export interface NavItem {
  href: string;
  label: string;
  en: string;
}

export interface SectionDef {
  id: string;
  visible: boolean;
  nav?: NavItem;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  imageId: string;
  imageAlt: string;
  year: string;
}

export interface Service {
  id: string;
  en: string;
  ko: string;
  description: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}
