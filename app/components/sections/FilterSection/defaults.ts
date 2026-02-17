/**
 * Default data for FilterSection component
 * Used as fallback when no CMS data is provided
 */

export const defaultFilterSectionData = {
  filters: [
    { label: 'All Projects', value: 'all' },
    { label: 'Residential', value: 'residential' },
    { label: 'Commercial', value: 'commercial' },
    { label: 'Renovation', value: 'renovation' },
    { label: 'Landscaping', value: 'landscaping' }
  ],
  activeFilter: 'all',
  onFilterChange: (filter: string) => {
    console.log('Filter changed to:', filter);
  },
  background: 'white' as const
};
