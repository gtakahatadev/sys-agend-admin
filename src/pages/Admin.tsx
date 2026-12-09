import SideBar, { type TelaAtiva } from "../components/SideBar/SideBar";
import Calendar from "../components/Calendar/Calendar";
import styles from "./Admin.module.css";
import { useState } from "react";
import Appointment from "../components/Appointment/Appointment";

interface AdminProps {
  aoSair: () => void;
}

export default function Admin(props: AdminProps) {
  const [screen, setScreen] = useState<TelaAtiva>("calendario");

  return (
    <main className={styles.admin}>
      <div className={styles.sidebarContainer}>
        <SideBar
          telaAtiva={screen}
          aoAbrirCalendario={() => setScreen("calendario")}
          aoAbrirAgendamento={() => setScreen("agendamento")}
          aoAbrirprofissional={() => setScreen("profissionais")}
          aoAbrirServico={() => setScreen("servicos")}
          aoAbrirCliente={() => setScreen("clientes")}
        />
        <button className={styles.exitButton} onClick={props.aoSair}>
          Sair
        </button>
      </div>
      <div className={styles.contentContainer}>
        {screen === "calendario" && <Calendar />}
        {screen === "agendamento" && <Appointment />}
        {/* {screen === "profissionais" && <Calendar />}
      {screen === "servicos" && <Calendar />}
      {screen === "clientes" && <Calendar />} */}
      </div>
    </main>
  );
}
