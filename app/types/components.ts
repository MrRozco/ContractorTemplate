/**
 * Central type definitions for all component data structures
 * This file is used by both components and CMS integrations
 */

import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

// ============================================================================
// GLOBAL COMPONENTS
// ============================================================================

export interface NavbarData {
  logo: {
    primary: string;
    accent: string;
  };
  contact: {
    phone: string;
    email: string;
  };
  hours: string;
  menuItems: Array<{
    label: string;
    href: string;
  }>;
  ctaButton: {
    label: string;
    href: string;
  };
}

export interface FooterData {
  logo: {
    primary: string;
    accent: string;
  };
  description: string;
  contact: {
    address: string;
    phone: string;
    email: string;
  };
  links: {
    company: Array<{ label: string; href: string }>;
    services: Array<{ label: string; href: string }>;
  };
  socialMedia: Array<{
    platform: string;
    url: string;
    icon?: ReactNode;
  }>;
  copyright: string;
}

// ============================================================================
// SECTION COMPONENTS
// ============================================================================

export interface HeroData {
  title: string | ReactNode;
  description: string;
  backgroundImage?: string;
  actions?: ReactNode;
  variant?: 'full' | 'medium';
  height?: 'full' | 'medium';
}

export interface ServiceData {
  icon: LucideIcon | ReactNode;
  title: string;
  description: string;
  link?: string;
}

export interface ServicesGridData {
  title?: string;
  description?: string;
  services: ServiceData[];
  background?: 'white' | 'gray';
  columns?: 2 | 3;
}

export interface ProjectData {
  id: number;
  title: string;
  category: string;
  location: string;
  image: string;
  description?: string;
  completionDate?: string;
  duration?: string;
  client?: string;
  tags?: string[];
}

export interface ProjectsSectionData {
  title: string;
  description: string;
  projects: ProjectData[];
  viewAllLink?: string;
  background?: 'white' | 'gray';
}

export interface ProjectsGridData {
  projects: ProjectData[];
  columns?: 2 | 3 | 4;
}

export interface CTASectionData {
  title: string;
  description: string;
  primaryButton?: {
    label: string;
    href: string;
  };
  secondaryButton?: {
    label: string;
    href: string;
  };
  background?: 'primary' | 'secondary' | 'dark';
}

export interface FAQData {
  question: string;
  answer: string;
}

export interface FAQSectionData {
  title: string;
  description: string;
  faqs: FAQData[];
  background?: 'white' | 'gray';
}

export interface StatData {
  value: string;
  label: string;
}

export interface StatsData {
  stats: StatData[];
  background?: 'white' | 'gray' | 'dark';
  variant?: 'default' | 'compact';
}

export interface FeatureData {
  icon: LucideIcon | ReactNode;
  title: string;
  description: string;
}

export interface StorySectionData {
  title: string;
  description: string;
  features: FeatureData[];
  image: string;
  imagePosition?: 'left' | 'right';
  background?: 'white' | 'gray';
}

export interface InfoCardData {
  icon: ReactNode;
  title: string;
  content: string;
}

export interface InfoSectionData {
  title: string;
  description: string;
  cards: InfoCardData[];
  background?: 'white' | 'gray';
}

export interface TeamMemberData {
  name: string;
  role: string;
  image: string;
  bio?: string;
  social?: {
    linkedin?: string;
    twitter?: string;
    email?: string;
  };
}

export interface TeamGridData {
  title: string;
  description: string;
  members: TeamMemberData[];
  columns?: 2 | 3 | 4;
  background?: 'white' | 'gray';
}

export interface FilterOption {
  id: string;
  label: string;
}

export interface FilterSectionData {
  title: string;
  description?: string;
  filters: FilterOption[];
  defaultFilter?: string;
  items: any[]; // Generic items that will be filtered
  renderItem: (item: any) => ReactNode;
}

export interface ContentSectionData {
  title?: string;
  content: string | ReactNode;
  image?: string;
  imagePosition?: 'left' | 'right';
  background?: 'white' | 'gray';
}

export interface BeforeAfterSliderData {
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
}

export interface MapSectionData {
  title?: string;
  description?: string;
  address: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  mapStyle?: 'default' | 'satellite' | 'terrain';
  zoom?: number;
}

// ============================================================================
// UI COMPONENTS
// ============================================================================

export interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'base' | 'large';
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  icon?: ReactNode;
}

export interface SectionHeaderData {
  title: string | ReactNode;
  description?: string;
  align?: 'left' | 'center';
}

export interface ContactFormData {
  title?: string;
  description?: string;
  fields: Array<{
    name: string;
    label: string;
    type: 'text' | 'email' | 'tel' | 'textarea' | 'select';
    placeholder?: string;
    required?: boolean;
    options?: string[]; // For select fields
  }>;
  submitButton: {
    label: string;
  };
  successMessage?: string;
  errorMessage?: string;
  endpoint?: string; // API endpoint for form submission
}

export interface ContactInfoData {
  address: string;
  phone: string;
  email: string;
  hours: string;
  social?: {
    facebook?: string;
    twitter?: string;
    linkedin?: string;
    instagram?: string;
  };
}

export interface ContactSectionData {
  title: string;
  description: string;
  formData: ContactFormData;
  contactInfo: ContactInfoData;
  background?: 'white' | 'gray';
}

export interface FeatureListData {
  features: FeatureData[];
  variant?: 'grid' | 'list';
  columns?: 2 | 3;
}

export interface ProjectDetailCardData extends ProjectData {
  description: string;
  completionDate: string;
  duration: string;
  client: string;
  gallery?: string[];
  details?: {
    [key: string]: string;
  };
}

// ============================================================================
// PAGE DATA STRUCTURES
// ============================================================================

export interface HomePageData {
  hero: HeroData;
  stats: StatsData;
  services: ServicesGridData;
  aboutPreview: StorySectionData;
  featuredProjects: ProjectsSectionData;
  cta: CTASectionData;
}

export interface AboutPageData {
  hero: HeroData;
  story: StorySectionData;
  stats: StatsData;
  team: TeamGridData;
  cta: CTASectionData;
}

export interface ProjectsPageData {
  hero: HeroData;
  filters: FilterSectionData;
  projects: ProjectsGridData;
}

export interface ProjectDetailPageData {
  hero: HeroData;
  project: ProjectDetailCardData;
  relatedProjects?: ProjectData[];
  cta: CTASectionData;
}

export interface ContactPageData {
  hero: HeroData;
  contactSection: ContactSectionData;
  map?: MapSectionData;
  faq?: FAQSectionData;
}

// ============================================================================
// CMS RESPONSE TYPES
// ============================================================================

export interface CMSResponse<T> {
  data: T;
  status: 'success' | 'error';
  message?: string;
  timestamp: string;
}

export interface CMSError {
  code: string;
  message: string;
  field?: string;
}

// ============================================================================
// UTILITY TYPES
// ============================================================================

export type BackgroundVariant = 'white' | 'gray' | 'dark' | 'primary' | 'secondary';
export type AlignVariant = 'left' | 'center' | 'right';
export type SizeVariant = 'small' | 'base' | 'large';
export type ColumnCount = 1 | 2 | 3 | 4;
