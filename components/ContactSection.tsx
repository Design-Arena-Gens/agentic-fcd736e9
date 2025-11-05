import styles from "./ContactSection.module.css";

export default function ContactSection() {
  return (
    <section id="contact" className={`${styles.section} section`} aria-labelledby="contact-heading">
      <div className={styles.inner}>
        <div className={styles.info}>
          <p className="section-subtitle">Get in Touch</p>
          <h2 className="section-title" id="contact-heading">
            Ready to transform your team or career?
          </h2>
          <p className={styles.description}>
            Contact our admissions advisors to receive a personalized learning plan, cohort schedules, and tuition
            options. We respond within one business day.
          </p>
          <ul className={styles.list}>
            <li>
              <span aria-hidden="true">📧</span>
              <a href="mailto:hello@danyaracademy.com">hello@danyaracademy.com</a>
            </li>
            <li>
              <span aria-hidden="true">📞</span>
              <a href="tel:+1234567890">+1 (234) 567-890</a>
            </li>
            <li>
              <span aria-hidden="true">📍</span>
              Remote-first with hubs across Dubai, London, and Toronto
            </li>
          </ul>
        </div>
        <form className={styles.form} aria-label="Contact form">
          <div className={styles.fieldGroup}>
            <label htmlFor="name">Full Name</label>
            <input type="text" id="name" name="name" placeholder="Enter your full name" required />
          </div>
          <div className={styles.fieldGroup}>
            <label htmlFor="email">Email Address</label>
            <input type="email" id="email" name="email" placeholder="you@example.com" required />
          </div>
          <div className={styles.fieldGroup}>
            <label htmlFor="interest">Area of Interest</label>
            <select id="interest" name="interest" defaultValue="ai">
              <option value="ai">Artificial Intelligence</option>
              <option value="web">Web Development</option>
              <option value="data">Data Science</option>
              <option value="team">Corporate Training</option>
            </select>
          </div>
          <div className={styles.fieldGroup}>
            <label htmlFor="message">How can we help?</label>
            <textarea id="message" name="message" rows={4} placeholder="Share your goals or questions" />
          </div>
          <button type="submit" className="btn btn-secondary">
            Submit Inquiry
          </button>
        </form>
      </div>
    </section>
  );
}
