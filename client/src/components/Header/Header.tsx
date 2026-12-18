import styles from "./Header.module.css";

export default function Header() {
  return (
    <nav className={styles.mainNav}>
      <a href="" className={styles.navLogo}>
        SysAgend
      </a>
      <a href="" className={styles.navClinic}>
        Área da clínica
      </a>
    </nav>
  );
}
