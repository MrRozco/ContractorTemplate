import styles from './TeamMember.module.scss';

interface TeamMemberProps {
  name: string;
  role: string;
  experience: string;
  image: string;
}

export default function TeamMember({ name, role, experience, image }: TeamMemberProps) {
  return (
    <div className={styles.member}>
      <div className={styles.imageWrapper}>
        <img src={image} alt={name} className={styles.image} />
      </div>
      <div className={styles.info}>
        <h3 className={styles.name}>{name}</h3>
        <p className={styles.role}>{role}</p>
        <p className={styles.experience}>{experience}</p>
      </div>
    </div>
  );
}
