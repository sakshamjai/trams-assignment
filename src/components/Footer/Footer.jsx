import { FOOTER_COLUMNS } from '../../data/content';
import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          {FOOTER_COLUMNS.map((column) => (
            <div key={column.title} className={styles.column}>
              <h3 className={styles.columnTitle}>{column.title}</h3>

              {column.isContact ? (
                <div className={styles.linkList}>
                  {column.details.map((detail, index) => (
                    <p key={index} className={styles.contactText}>
                      {detail}
                    </p>
                  ))}
                </div>
              ) : (
                <nav aria-label={`${column.title} links`}>
                  <ul className={styles.linkList}>
                    {column.links.map(({ label, href }) => (
                      <li key={label}>
                        <a href={href} className={styles.link}>
                          {label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              )}
            </div>
          ))}
        </div>

        <p className={styles.copyright}>
          ©2023 Elementum. All rights reserved
        </p>
      </div>
    </footer>
  );
};

export default Footer;
