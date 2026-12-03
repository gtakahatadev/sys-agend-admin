import SideBar from "../components/SideBar/SideBar";
import Calendar from "../components/Calendar/Calendar";
import styles from "./Admin.module.css";

export default function Admin() {
  return (
    <main className={styles.admin}>
      <SideBar />
      <Calendar />
    </main>
  );
}
