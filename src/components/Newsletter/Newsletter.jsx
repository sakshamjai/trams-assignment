import styles from './Newsletter.module.css';

const Newsletter = () => {
  return (
    <section className={styles.section} aria-label="Newsletter subscription">
      {/* Decorative arrows */}
      <div className={styles.decorArrows} aria-hidden="true">
        <svg viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M30 5 L25 15 M30 5 L35 15" stroke="#e85d5d" strokeWidth="1.5" />
          <path d="M20 0 L15 12 M20 0 L25 12" stroke="#e85d5d" strokeWidth="1.5" />
          <path d="M40 8 L35 20 M40 8 L45 20" stroke="#e85d5d" strokeWidth="1.5" />
        </svg>
      </div>

      {/* Purple blob decoration */}
      <div className={styles.purpleBlob} aria-hidden="true">
        <svg viewBox="0 0 120 140" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="60" cy="70" rx="55" ry="65" fill="#7c3aed" opacity="0.85" />
          <ellipse cx="45" cy="55" rx="30" ry="40" fill="#9333ea" opacity="0.6" />
        </svg>
      </div>

      <div className={styles.container}>
        <h2 className={styles.heading}>
          Subscribe to
          <br />
          our newsletter
        </h2>
        <p className={styles.subtitle}>
          To make your stay special and even more memorable
        </p>
        <button
          className={styles.subscribeButton}
          type="button"
          aria-label="Subscribe to newsletter"
        >
          Subscribe Now
        </button>
      </div>
    </section>
  );
};

export default Newsletter;
