import { OFFERS } from '../../data/content';
import team4 from '../../assets/images/team-4.png';
import team7 from '../../assets/images/team-7.png';
import styles from './Offer.module.css';

const DECOR_IMAGES = [null, team4, team7];

const Offer = () => {
  return (
    <section className={styles.section} aria-label="What we offer">
      {/* Decorative wave line */}
      <div className={styles.decorWave} aria-hidden="true">
        <svg viewBox="0 0 200 300" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M100 0 C150 50, 50 100, 100 150 S150 250, 80 300"
            stroke="var(--curve-color)"
            strokeWidth="2"
            fill="none"
          />
        </svg>
      </div>

      <div className={styles.container}>
        <h2 className={styles.heading}>
          What we{' '}
          <span className={styles.highlight}>can</span>
          <br />
          <span className={styles.underline}>offer</span> you!
        </h2>

        <div className={styles.offerList}>
          {OFFERS.map((offer, index) => (
            <article
              key={offer.id}
              className={styles.offerRow}
              role="listitem"
            >
              <span className={styles.category}>{offer.category}</span>
              <h3 className={styles.title}>{offer.title}</h3>
              <div className={styles.arrow} aria-hidden="true">
                <span className={styles.arrowLine} />
              </div>
              {DECOR_IMAGES[index] && (
                <div className={styles.decorImage} aria-hidden="true">
                  <img
                    src={DECOR_IMAGES[index]}
                    alt=""
                    loading="lazy"
                  />
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Offer;
