import db from "../database.ts";

export interface AppointmentData {
  name: string;
  email: string;
  date: string;
  time: string;
  service: string;
}

export function createAppointment(data: AppointmentData) {
  const result = db
    .prepare(
      "INSERT INTO appointments (name, email, date, time, service) VALUES (?, ?, ?, ?, ?)",
    )
    .run(data.name, data.email, data.date, data.time, data.service);

  return getAppointmentById(Number(result.lastInsertRowid));
}

export function getAppointments() {
  return db
    .prepare(
      "SELECT id, name, email, date, time, service FROM appointments ORDER BY date, time",
    )
    .all();
}

export function getAppointmentById(id: number) {
  return db
    .prepare(
      "SELECT id, name, email, date, time, service FROM appointments WHERE id = ?",
    )
    .get(id);
}

export function updateAppointment(id: number, data: AppointmentData) {
  return db
    .prepare(
      "UPDATE appointments SET name = ?, email = ?, date = ?, time = ?, service = ? WHERE id = ?",
    )
    .run(data.name, data.email, data.date, data.time, data.service, id).changes;
}

export function deleteAppointment(id: number) {
  return db
    .prepare("DELETE FROM appointments WHERE id = ?")
    .run(id).changes;
}
