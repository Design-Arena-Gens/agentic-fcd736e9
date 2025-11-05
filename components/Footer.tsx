import Link from "next/link";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer} aria-labelledby="footer-heading">
      <div className={styles.inner}>
        <div className={styles.brandBlock}>
          <h2 id="footer-heading">Danyar Academy</h2>
          <p>
            Empowering professionals with future-proof skills in AI, software engineering, and data science through
            mentorship-driven learning.
          </p>
          <div className={styles.socials}>
            <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              LinkedIn
            </a>
            <a href="https://www.twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter">
              Twitter
            </a>
            <a href="https://www.youtube.com" target="_blank" rel="noreferrer" aria-label="YouTube">
              YouTube
            </a>
          </div>
        </div>
        <nav className={styles.links} aria-label="Footer navigation">
          <div>
            <h3>Academy</h3>
            <Link href="#courses">Programs</Link>
            <Link href="#featured">Tuition &amp; Financing</Link>
            <Link href="#instructors">Instructors</Link>
            <Link href="#testimonials">Alumni Success</Link>
          </div>
          <div>
            <h3>Resources</h3>
            <Link href="#blog">Blog</Link>
            <Link href="#contact">Corporate Training</Link>
            <Link href="#contact">Admissions</Link>
            <Link href="#contact">Scholarships</Link>
          </div>
          <div>
            <h3>Contact</h3>
            <a href="mailto:hello@danyaracademy.com">hello@danyaracademy.com</a>
            <a href="tel:+1234567890">+1 (234) 567-890</a>
            <span>Remote-first · Global cohorts</span>
          </div>
        </nav>
      </div>
      <div className={styles.bottom}>
        <span>&copy; {new Date().getFullYear()} Danyar Academy. All rights reserved.</span>
        <div className={styles.policyLinks}>
          <Link href="#">Privacy</Link>
          <Link href="#">Terms</Link>
          <Link href="#contact">Support</Link>
        </div>
      </div>
    </footer>
  );
}
