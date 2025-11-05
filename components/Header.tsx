import Link from "next/link";
import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header} aria-label="Primary">
      <div className={styles.inner}>
        <Link href="/" className={styles.brand} aria-label="Danyar Academy home">
          <span className={styles.logoCircle} aria-hidden="true">
            DA
          </span>
          <div>
            <strong>Danyar Academy</strong>
            <p>Empowering tech careers</p>
          </div>
        </Link>
        <nav className={styles.nav} aria-label="Primary navigation">
          <Link href="#courses">Courses</Link>
          <Link href="#featured">Featured</Link>
          <Link href="#instructors">Instructors</Link>
          <Link href="#testimonials">Testimonials</Link>
          <Link href="#blog">Blog</Link>
          <Link href="#contact">Contact</Link>
        </nav>
        <div className={styles.cta}>
          <Link href="#courses" className="btn btn-primary">
            Explore Courses
          </Link>
        </div>
      </div>
    </header>
  );
}
