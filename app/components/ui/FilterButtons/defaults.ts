/**
 * Default data for FilterButtons component
 * Used as fallback when no CMS data is provided
 */

export const defaultFilterButtonsData = {
  filters: [
    { label: 'All', value: 'all' },
    { label: 'Residential', value: 'residential' },
    { label: 'Commercial', value: 'commercial' },
    { label: 'Renovation', value: 'renovation' }
  ],
  activeFilter: 'all',
  onFilterChange: (filter: string) => {
    console.log('Filter changed to:', filter);
  }
};
