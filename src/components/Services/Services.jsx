import servicesImg from '../../assets/images/services.png';
import team3 from '../../assets/images/team-3.png';
import team5 from '../../assets/images/team-5.png';
import styles from './Services.module.css';

const Services = () => {
  return (
    <section className={styles.section} id="services" aria-label="Our services">
      <div className={styles.container}>
        <div className={styles.imageContent}>
          {/* Decorative curved line */}
          <div className={styles.curveLine} aria-hidden="true">
            <svg viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M0 150 C100 50, 200 250, 400 100"
                stroke="var(--curve-color)"
                strokeWidth="2"
                fill="none"
              />
            </svg>
          </div>

          {/* Red triangle */}
          <div className={styles.redTriangle} aria-hidden="true">
            <svg viewBox="0 0 200 220" fill="none" xmlns="http://www.w3.org/2000/svg">
              <polygon points="100,0 200,220 0,220" fill="#e85d5d" opacity="0.75" />
            </svg>
          </div>

          <div className={styles.mainImage}>
            <img
              src={servicesImg}
              alt="Team members collaborating at a laptop in a modern office"
              loading="lazy"
            />
          </div>

          {/* Small circular overlay photos */}
          <div className={`${styles.overlayCircle} ${styles.overlayCircle1}`}>
            <img src={team3} alt="Team member portrait" loading="lazy" />
          </div>
          <div className={`${styles.overlayCircle} ${styles.overlayCircle2}`}>
            <img src={team5} alt="Team member portrait" loading="lazy" />
          </div>
        </div>

        <div className={styles.textContent}>
          <h2 className={styles.heading}>
            See how we can
            <br />
            help you{' '}
            <span className={styles.underline}>progress</span>
          </h2>
          <p className={styles.description}>
            We add a layer of fearless insights and action that allows change
            makers to accelerate their progress in areas such as brand, design,
            digital, comms and social research.
          </p>
          <a href="#contact" className={styles.readMore} aria-label="Read more about our services">
            Read more
            <span className={styles.readMoreLine} aria-hidden="true" />
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
