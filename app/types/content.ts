import type { FooterLink } from './footer';

export interface SiteContent {
  name: string;
  greeting: string;
  introduction: string;
  siteName: string;
}

export type EducationStatus =
  | 'completed'
  | 'attending_preparing'
  | 'future_aspiration';

export interface EducationEntry {
  id: string;
  institution: string;
  location?: string;
  qualification?: string;
  level?: string;
  result?: string;
  description?: string;
  status: EducationStatus;
  statusLabel: string;
  isEnrolled?: boolean;
}

export type WindowDescriptor = string;

export type SocialLinkKind = 'external' | 'email';

export interface SocialLink extends FooterLink {
  kind?: SocialLinkKind;
}

export interface ResumeConfig {
  available: boolean;
  label: string;
  statusText: string;
  url: string | null;
}

export interface ProjectEntry {
  id: string;
  name: string;
  tagline?: string;
  description: string;
  period?: string;
  techStack?: string[];
  liveUrl?: string;
  githubUrl?: string;
  status?: string;
  featured?: boolean;
}
