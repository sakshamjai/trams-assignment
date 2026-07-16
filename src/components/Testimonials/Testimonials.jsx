import { TESTIMONIAL } from '../../data/content';
import team1 from '../../assets/images/team-1.png';
import team2 from '../../assets/images/team-2.png';
import team3 from '../../assets/images/team-3.png';
import team4 from '../../assets/images/team-4.png';
import team5 from '../../assets/images/team-5.png';
import team7 from '../../assets/images/team-7.png';
import team8 from '../../assets/images/team-8.png';
import styles from './Testimonials.module.css';

const LEFT_AVATARS = [
  { src: team1, name: 'Team member 1', size: styles.avatarSmall },
  { src: team7, name: 'Team member 7', size: styles.avatarMedium },
  { src: team3, name: 'Team member 3', size: styles.avatarSmall },
];

const RIGHT_AVATARS = [
  { src: team4, name: 'Team member 4', size: styles.avatarSmall },
  { src: team5, name: 'Team member 5', size: styles.avatarSmall },
  { src: team8, name: 'Team member 8', size: styles.avatarLarge },
];

const Testimonials = () => {
  return (
    <section className={styles.section} aria-label="Customer testimonials">
      <div className={styles.container}>
        <h2 className={styles.heading}>
          <span className={styles.underline}>What</span> our customer
          <br />
          says{' '}
          <span className={styles.highlight}>About Us</span>
        </h2>

        <div className={styles.content}>
          {/* Left avatars */}
          <div className={styles.avatarsLeft}>
            {LEFT_AVATARS.map((avatar, index) => (
              <div
                key={`left-${index}`}
                className={`${styles.avatar} ${avatar.size}`}
              >
                <img
                  src={avatar.src}
                  alt={`Customer ${avatar.name}`}
                  loading="lazy"
                />
              </div>
            ))}
          </div>

          {/* Quote card */}
          <blockquote className={styles.quoteCard}>
            <div className={styles.quoteOpen} aria-hidden="true">❝</div>
            <p className={styles.quoteText}>{TESTIMONIAL.quote}</p>
            <div className={styles.quoteClose} aria-hidden="true">❞</div>
          </blockquote>

          {/* Right avatars */}
          <div className={styles.avatarsRight}>
            {RIGHT_AVATARS.map((avatar, index) => (
              <div
                key={`right-${index}`}
                className={`${styles.avatar} ${avatar.size}`}
              >
                <img
                  src={avatar.src}
                  alt={`Customer ${avatar.name}`}
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
