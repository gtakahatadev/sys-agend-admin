import styles from "./Appointment.module.css";
import { useState } from "react";

export default function Appointment() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [service, setService] = useState("");
  const [message, setMessage] = useState("");

  async function armazenarAgendamento() {
    try {
      const token = sessionStorage.getItem("authToken");
      const response = await fetch("http://localhost:3000/appointments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({ name, email, date, time, service }),
      });
      if (!response.ok) {
        console.error("Erro ao armazenar agendamento:");
        return;
      }
      const resultRequest = await response.json();
      console.log("Agendamento armazenado com sucesso:", resultRequest);
      setMessage("Agendamento armazenado com sucesso!");
    } catch (error) {
      console.error(error);
    }
  }
  return (
    <form
      className={styles.appointmentForm}
      onSubmit={(e) => {
        e.preventDefault();
        armazenarAgendamento();
      }}
    >
      <h1 className={styles.appointmentTitle}>Agendamentos</h1>
      <p className={styles.appointmentDescription}>
        Preencha os dados para realizar o agendamento
      </p>
      <label className={styles.appointmentLabel} htmlFor="clientName">
        Nome do cliente
      </label>
      <input
        value={name}
        id="clientName"
        className={styles.appointmentInput}
        type="text"
        placeholder="Nome do cliente"
        onChange={(e) => setName(e.target.value)}
        required
      />
      <label className={styles.appointmentLabel} htmlFor="clientEmail">
        E-mail
      </label>
      <input
        value={email}
        id="clientEmail"
        className={styles.appointmentInput}
        type="email"
        placeholder="E-mail"
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <label className={styles.appointmentLabel} htmlFor="appointmentDate">
        Data
      </label>
      <input
        value={date}
        id="appointmentDate"
        className={styles.appointmentInput}
        type="date"
        placeholder="Data"
        onChange={(e) => setDate(e.target.value)}
        required
      />
      <label className={styles.appointmentLabel} htmlFor="appointmentTime">
        Hora
      </label>
      <input
        value={time}
        id="appointmentTime"
        className={styles.appointmentInput}
        type="time"
        placeholder="Hora"
        onChange={(e) => setTime(e.target.value)}
        required
      />
      <label className={styles.appointmentLabel} htmlFor="appointmentService">
        Serviço
      </label>
      <input
        value={service}
        id="appointmentService"
        className={styles.appointmentInput}
        type="text"
        placeholder="Ex: Rinoplastia, Lipoaspiração, etc."
        onChange={(e) => setService(e.target.value)}
        required
      />
      <button className={styles.appointmentButton} type="submit">
        Agendar
      </button>
      <p role="status">{message}</p>
    </form>
  );
}
