import { LucideIcon } from 'lucide-react';

export interface NavItem {
  label: string;
  href: string;
}

export interface StatItem {
  value: string;
  label: string;
  description: string;
}

export interface ProgramItem {
  title: string;
  description: string;
  icon: LucideIcon;
  sdgs: string[];
}

export interface StoryItem {
  title: string;
  snippet: string;
  author: string;
  imageSeed: number;
}

export interface TeamMember {
  name: string;
  role: string;
  imageSeed: number;
}