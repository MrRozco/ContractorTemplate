import FilterButtons from './FilterButtons';
import styles from '../../styles/components/FilterSection.module.scss';

interface Filter {
  label: string;
  value: string;
}

interface FilterSectionProps {
  filters: Filter[];
  activeFilter: string;
  onFilterChange: (filter: string) => void;
  background?: 'white' | 'gray';
}

export default function FilterSection({ 
  filters, 
  activeFilter, 
  onFilterChange,
  background = 'white'
}: FilterSectionProps) {
  return (
    <section className={`${styles.filterSection} ${styles[background]}`}>
      <div className={styles.container}>
        <FilterButtons
          filters={filters}
          activeFilter={activeFilter}
          onFilterChange={onFilterChange}
        />
      </div>
    </section>
  );
}
