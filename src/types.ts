export interface Service {
  id: string;
  title: string;
  tag: string;
  description: string;
  icon: string; // Lucide icon name
  longDescription: string;
  playbook: string[];
  metrics: string;
}

export interface Product {
  id: string;
  name: string;
  tagline: string;
  badge: string;
  description: string;
  features: string[];
  emoji: string;
  siteUrl?: string;
}

export interface Founder {
  name: string;
  role: string;
  bio: string;
  image?: string;
  socials: {
    linkedin?: string;
    instagram?: string;
    youtube?: string;
  };
  tags: string[];
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  icon: string;
}

export interface AuditQuestion {
  id: string;
  question: string;
  options: { value: string; label: string; icon?: string }[];
}
