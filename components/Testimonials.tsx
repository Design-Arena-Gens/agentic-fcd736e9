import Image from "next/image";
import styles from "./Testimonials.module.css";
import { testimonials } from "@/data/siteData";

export default function Testimonials() {
  return (
    <section id="testimonials" className={`${styles.section} section`} aria-labelledby="testimonials-heading">
      <div className="container">
        <p className="section-subtitle">Student Success</p>
        <h2 className="section-title" id="testimonials-heading">
          Stories from professionals who leveled up with us
        </h2>
        <p className="section-description">
          Danyar Academy alumni lead product teams, pioneer AI research, and launch transformative startups. Hear their
          journeys.
        </p>
        <div className={styles.grid}>
          {testimonials.map((testimonial) => (
            <figure key={testimonial.id} className={styles.card}>
              <div className={styles.avatar}>
                <Image
                  src={testimonial.avatar}
                  alt={`Portrait of ${testimonial.name}`}
                  fill
                  sizes="(max-width: 768px) 80px, 96px"
                />
              </div>
              <blockquote>
                <span aria-hidden="true" className={styles.quoteIcon}>
                  “
                </span>
                <p>{testimonial.quote}</p>
              </blockquote>
              <figcaption>
                <strong>{testimonial.name}</strong>
                <span>{testimonial.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
