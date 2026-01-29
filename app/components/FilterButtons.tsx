import styles from './FilterButtons.module.scss';

interface FilterButton {
  label: string;
  value: string;
}

interface FilterButtonsProps {
  filters: FilterButton[];
  activeFilter: string;
  onFilterChange: (filter: string) => void;
}

export default function FilterButtons({ filters, activeFilter, onFilterChange }: FilterButtonsProps) {
  return (
    <div className={styles.filterContainer}>
      {filters.map((filter) => (
        <button
          key={filter.value}
          onClick={() => onFilterChange(filter.value)}
          className={`${styles.filterButton} ${activeFilter === filter.value ? styles.active : ''}`}
        >
          {filter.label}
        </button>
      ))}
    </div>
  );
}
