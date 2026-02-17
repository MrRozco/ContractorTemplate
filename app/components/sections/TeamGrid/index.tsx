import TeamMember from '../../ui/TeamMember';
import SectionHeader from '../../ui/SectionHeader';
import styles from './TeamGrid.module.scss';

interface Member {
  name: string;
  role: string;
  experience: string;
  image: string;
}

interface TeamGridProps {
  title?: string;
  description?: string;
  members: Member[];
  background?: 'white' | 'gray';
}

export default function TeamGrid({ title, description, members, background = 'gray' }: TeamGridProps) {
  return (
    <section className={`${styles.section} ${styles[`section--${background}`]}`}>
      <div className={styles.container}>
        {title && <SectionHeader title={title} description={description} />}
        <div className={styles.grid}>
          {members.map((member, index) => (
            <TeamMember
              key={index}
              name={member.name}
              role={member.role}
              experience={member.experience}
              image={member.image}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
