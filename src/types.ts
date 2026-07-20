export interface Service {
  id: string;
  title: string;
  description: string;
  details: string[];
  iconName: string;
}

export interface Stat {
  label: string;
  value: string;
  subtext: string;
}

export interface Step {
  number: string;
  title: string;
  description: string;
  highlight: string;
}

export interface Solution {
  title: string;
  description: string;
  category: string;
  benefits: string[];
  iconName: string;
}

export interface CaseStudy {
  title: string;
  metric: string;
  label: string;
  description: string;
  outcome: string;
  industry: string;
}

export interface Testimonial {
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
  avatarUrl?: string;
  avatarFallback: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface TechItem {
  name: string;
  category: string;
  iconName: string;
}
