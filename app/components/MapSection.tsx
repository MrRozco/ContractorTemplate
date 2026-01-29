import styles from '../../styles/components/MapSection.module.scss';

interface MapSectionProps {
  mapUrl: string;
}

export default function MapSection({ mapUrl }: MapSectionProps) {
  return (
    <section className={styles.mapSection}>
      <iframe
        src={mapUrl}
        width="100%"
        height="100%"
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>
    </section>
  );
}
