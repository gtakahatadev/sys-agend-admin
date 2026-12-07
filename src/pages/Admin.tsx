import SideBar from "../components/SideBar/SideBar";
import Calendar from "../components/Calendar/Calendar";
import styles from "./Admin.module.css";

interface AdminProps {
  aoSair: () => void;
}

export default function Admin(props: AdminProps) {
  return (
    <main className={styles.admin}>
      <div className={styles.sidebarContainer}>
        <SideBar />
        <button className={styles.exitButton} onClick={props.aoSair}>
          Sair
        </button>
      </div>
      <Calendar />
    </main>
  );
}
