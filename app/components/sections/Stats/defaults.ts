/**
 * Default data for Stats component
 * Used as fallback when no CMS data is provided
 */

import type { StatsData } from '@/app/types/components';

export const defaultStatsData: StatsData = {
  background: 'primary',
  variant: 'default',
  stats: [
    { value: '500+', label: 'Projects Completed' },
    { value: '30+', label: 'Years Experience' },
    { value: '98%', label: 'Client Satisfaction' },
    { value: '150+', label: 'Expert Team' }
  ]
};
