import Link from "next/link";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      <div className={styles.content}>
        <div className={styles.textBlock}>
          <span className="tag" aria-label="Accredited online academy">
            Transform Your Future
          </span>
          <h1 id="hero-heading">
            Master Computer Skills &amp; AI with Danyar Academy
          </h1>
          <p>
            Learn from industry-leading mentors through immersive, project-based courses. Acquire the in-demand
            capabilities that propel innovators, product builders, and analysts forward.
          </p>
          <div className={styles.actions}>
            <Link href="#featured" className="btn btn-primary">
              Browse Featured Courses
            </Link>
            <Link href="#contact" className={styles.linkCta}>
              Talk to Admissions &rarr;
            </Link>
          </div>
        </div>
        <div className={styles.showcase} aria-hidden="true">
          <div className={styles.metricCard}>
            <strong>4.9/5</strong>
            <span>Average student rating</span>
          </div>
          <div className={styles.metricCard}>
            <strong>7,500+</strong>
            <span>Graduates placed worldwide</span>
          </div>
          <div className={styles.metricCard}>
            <strong>92%</strong>
            <span>Career advancement within 6 months</span>
          </div>
          <div className={styles.pattern} />
        </div>
      </div>
    </section>
  );
}
