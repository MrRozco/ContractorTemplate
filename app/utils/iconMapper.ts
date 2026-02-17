/**
 * Icon Mapper Utility
 * Maps string icon names from CMS to actual Lucide React icon components
 */

import {
  Building,
  Award,
  Users,
  Clock,
  CheckCircle,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Wrench,
  Home,
  Briefcase,
  Target,
  TrendingUp,
  Shield,
  Settings,
  Lightbulb,
  Heart,
  Star,
  Zap,
  Box,
  Package,
  Truck,
  Hammer,
  PaintBucket,
  Ruler,
  HardHat,
  type LucideIcon
} from 'lucide-react';

/**
 * Map of icon names to Lucide components
 * Add new icons here as needed
 */
const iconMap: Record<string, LucideIcon> = {
  // Common icons
  Building,
  Award,
  Users,
  Clock,
  CheckCircle,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Home,
  
  // Business icons
  Briefcase,
  Target,
  TrendingUp,
  Shield,
  Star,
  
  // Construction specific
  Wrench,
  Hammer,
  PaintBucket,
  Ruler,
  HardHat,
  
  // Utility icons
  Settings,
  Lightbulb,
  Heart,
  Zap,
  Box,
  Package,
  Truck,
};

/**
 * Get Lucide icon component from string name
 * 
 * @param iconName - String name of the icon (e.g., 'Building', 'Award')
 * @returns Lucide icon component or Box as fallback
 * 
 * @example
 * const Icon = getIcon('Building');
 * <Icon />
 */
export function getIcon(iconName: string): LucideIcon {
  const Icon = iconMap[iconName];
  
  if (!Icon) {
    if (process.env.NODE_ENV === 'development') {
      console.warn(
        `⚠️ Icon "${iconName}" not found in iconMap. Using fallback (Box).\n` +
        `   Available icons: ${Object.keys(iconMap).join(', ')}`
      );
    }
    return Box; // Fallback icon
  }
  
  return Icon;
}

/**
 * Check if an icon name is valid
 */
export function isValidIcon(iconName: string): boolean {
  return iconName in iconMap;
}

/**
 * Get all available icon names
 */
export function getAvailableIcons(): string[] {
  return Object.keys(iconMap).sort();
}

/**
 * Map array of icon names to components
 */
export function mapIcons(iconNames: string[]): LucideIcon[] {
  return iconNames.map(getIcon);
}

export default iconMap;
