import { TEAM_MEMBERS } from '../../data/content';
import team1 from '../../assets/images/team-1.png';
import team2 from '../../assets/images/team-2.png';
import team3 from '../../assets/images/team-3.png';
import team4 from '../../assets/images/team-4.png';
import team5 from '../../assets/images/team-5.png';
import team6 from '../../assets/images/team-6.png';
import team7 from '../../assets/images/team-7.png';
import team8 from '../../assets/images/team-8.png';
import styles from './Team.module.css';

const TEAM_IMAGES = [team1, team2, team3, team4, team5, team6, team7, team8];

const SIZE_CLASSES = [
  styles.memberMedium,
  styles.memberLarge,
  styles.memberMedium,
  styles.memberSmall,
  styles.memberSmall,
  styles.memberLarge,
  styles.memberMedium,
  styles.memberSmall,
];

const Team = () => {
  return (
    <section className={styles.team} aria-label="Our team members">
      <div className={styles.teamContainer}>
        {/* Decorative pink blobs */}
        <div className={`${styles.pinkBlob} ${styles.pinkBlob1}`} aria-hidden="true" />
        <div className={`${styles.pinkBlob} ${styles.pinkBlob2}`} aria-hidden="true" />

        <div className={styles.grid}>
          {TEAM_MEMBERS.map((member, index) => (
            <div
              key={member.id}
              className={`${styles.member} ${SIZE_CLASSES[index] || styles.memberMedium}`}
            >
              {/* Decorative circle behind some images */}
              {index % 3 === 0 && (
                <div
                  className={`${styles.decorCircle} ${styles.decorCircleGray}`}
                  aria-hidden="true"
                />
              )}
              <div className={styles.imageWrapper}>
                <img
                  src={TEAM_IMAGES[index]}
                  alt={`${member.name}, ${member.role}`}
                  className={styles.image}
                  loading="lazy"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
