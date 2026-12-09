import styles from "./Appointment.module.css";

export default function Appointment() {
  return (
    <form className={styles.appointmentForm}>
        <h1 className={styles.appointmentTitle}>Agendamentos</h1>
        <p className={styles.appointmentDescription}>Preencha os dados para realizar o agendamento</p>
        <label className={styles.appointmentLabel} htmlFor="clientName">Nome do cliente</label>
      <input id="clientName" className={styles.appointmentInput} type="text" placeholder="Nome do cliente" />
      <label className={styles.appointmentLabel} htmlFor="clientEmail">E-mail</label>
      <input id="clientEmail" className={styles.appointmentInput} type="email" placeholder="E-mail" />
      <label className={styles.appointmentLabel} htmlFor="appointmentDate">Data</label>
      <input id="appointmentDate" className={styles.appointmentInput} type="date" placeholder="Data" />
      <label className={styles.appointmentLabel} htmlFor="appointmentTime">Hora</label>
      <input id="appointmentTime" className={styles.appointmentInput} type="time" placeholder="Hora" />
      <button className={styles.appointmentButton} type="submit">
        Agendar
      </button>
    </form>
  );
}
