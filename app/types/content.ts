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

export type SocialLink = FooterLink;

export interface ResumeConfig {
  available: boolean;
  label: string;
  statusText: string;
  url: string | null;
}
