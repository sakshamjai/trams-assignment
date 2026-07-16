import styles from './Hero.module.css';

const Hero = () => {
  return (
    <section className={styles.hero} id="home" aria-label="Hero">
      {/* Decorative curve on the left */}
      <div className={styles.decorCurveLeft} aria-hidden="true">
        <svg viewBox="0 0 200 400" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M180 0 C180 80, 20 120, 40 200 S180 320, 120 400"
            stroke="#e85d5d"
            strokeWidth="2"
            fill="none"
          />
          <path
            d="M160 0 C160 80, 0 120, 20 200 S160 320, 100 400"
            stroke="#1a1a1a"
            strokeWidth="1.5"
            fill="none"
          />
        </svg>
      </div>

      <div className={styles.heroContent}>
        {/* Pink decorative dots */}
        <span className={`${styles.pinkDot} ${styles.pinkDot1}`} aria-hidden="true" />
        <span className={`${styles.pinkDot} ${styles.pinkDot2}`} aria-hidden="true" />
        <span className={`${styles.pinkDot} ${styles.pinkDot3}`} aria-hidden="true" />

        <h1 className={styles.heading}>
          The{' '}
          <span className={styles.underlineDecor}>thinkers</span> and
          <br />
          doers were{' '}
          <span className={styles.underlineDecor}>changing</span>
          <br />
          the{' '}
          <span className={styles.highlightStatus}>status</span>{' '}
          Quo with
          <span className={styles.purpleBlob} aria-hidden="true" />
        </h1>

        <p className={styles.subtitle}>
          We are a team of strategists, designers communicators, researchers. Together,
          we believe that progress only happens when you refuse to play things safe.
        </p>
      </div>
    </section>
  );
};

export default Hero;
