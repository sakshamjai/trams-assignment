import tomorrowImg from '../../assets/images/tomorrow.png';
import styles from './BetterTomorrow.module.css';

const BetterTomorrow = () => {
  return (
    <section className={styles.section} aria-label="Better Tomorrow">
      <div className={styles.container}>
        <div className={styles.textContent}>
          <h2 className={styles.heading}>
            <span className={styles.underline}>Tomorrow</span> should
            <br />
            be better than{' '}
            <span className={styles.highlight}>today</span>
          </h2>
          <p className={styles.description}>
            We are a team of strategists, designers communicators, researchers.
            Together, we believe that progress only happens when you refuse
            to play things safe.
          </p>
          <a href="#services" className={styles.readMore} aria-label="Read more about our vision">
            Read more
            <span className={styles.readMoreLine} aria-hidden="true" />
            <span className={styles.readMoreArrow} aria-hidden="true">→</span>
          </a>
        </div>

        <div className={styles.imageContent}>
          <div className={styles.gradientOverlay} aria-hidden="true" />
          <div className={styles.triangle} aria-hidden="true">
            <svg viewBox="0 0 180 200" fill="none" xmlns="http://www.w3.org/2000/svg">
              <polygon points="90,0 180,200 0,200" fill="#e85d5d" opacity="0.85" />
            </svg>
          </div>
          <div className={styles.imageCircle}>
            <img
              src={tomorrowImg}
              alt="Business professionals discussing strategy at a conference table"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default BetterTomorrow;
