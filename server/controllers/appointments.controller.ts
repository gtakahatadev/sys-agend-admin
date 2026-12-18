import type { Request, Response } from "express";
import * as z from "zod";
import db from "../database.ts";

const appointmentSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.email(),
  date: z.iso.date(),
  time: z.iso.time(),
  service: z.string().trim().min(2).max(100),
});

function parseId(value: string | string[] | undefined) {
  if (typeof value !== "string") {
    return null;
  }

  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}

function findAppointmentById(id: number) {
  return db
    .prepare(
      "SELECT id, name, email, date, time, service FROM appointments WHERE id = ?",
    )
    .get(id);
}

export const createAppointment = (req: Request, res: Response) => {
  const result = appointmentSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      message: "Dados inválidos",
      error: result.error.issues,
    });
  }

  const { name, email, date, time, service } = result.data;
  const insert = db
    .prepare(
      "INSERT INTO appointments (name, email, date, time, service) VALUES (?, ?, ?, ?, ?)",
    )
    .run(name, email, date, time, service);
  const appointment = findAppointmentById(Number(insert.lastInsertRowid));

  return res.status(201).json({
    message: "Agendamento criado com sucesso",
    appointment,
  });
};

export const getAppointments = (_req: Request, res: Response) => {
  const appointments = db
    .prepare(
      "SELECT id, name, email, date, time, service FROM appointments ORDER BY date, time",
    )
    .all();

  return res.status(200).json({ appointments });
};

export const getAppointmentById = (req: Request, res: Response) => {
  const id = parseId(req.params.id);
  if (id === null) {
    return res.status(400).json({ message: "ID de agendamento inválido" });
  }

  const appointment = findAppointmentById(id);
  if (!appointment) {
    return res.status(404).json({ message: "Agendamento não encontrado" });
  }

  return res.status(200).json({ appointment });
};

export const updateAppointment = (req: Request, res: Response) => {
  const id = parseId(req.params.id);
  if (id === null) {
    return res.status(400).json({ message: "ID de agendamento inválido" });
  }

  const result = appointmentSchema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({
      message: "Dados inválidos",
      error: result.error.issues,
    });
  }

  const { name, email, date, time, service } = result.data;
  const update = db
    .prepare(
      "UPDATE appointments SET name = ?, email = ?, date = ?, time = ?, service = ? WHERE id = ?",
    )
    .run(name, email, date, time, service, id);

  if (update.changes === 0) {
    return res.status(404).json({ message: "Agendamento não encontrado" });
  }

  return res.status(200).json({
    message: "Agendamento atualizado com sucesso",
    appointment: findAppointmentById(id),
  });
};

export const deleteAppointment = (req: Request, res: Response) => {
  const id = parseId(req.params.id);
  if (id === null) {
    return res.status(400).json({ message: "ID de agendamento inválido" });
  }

  const deletion = db.prepare("DELETE FROM appointments WHERE id = ?").run(id);
  if (deletion.changes === 0) {
    return res.status(404).json({ message: "Agendamento não encontrado" });
  }

  return res.status(200).json({ message: "Agendamento removido com sucesso" });
};
