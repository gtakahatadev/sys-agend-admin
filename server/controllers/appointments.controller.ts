import type { Request, Response } from "express";
import * as z from "zod";
import {
  createAppointment as insertAppointment,
  deleteAppointment as removeAppointment,
  getAppointmentById as findAppointmentById,
  getAppointments as selectAppointments,
  updateAppointment as saveAppointment,
} from "../models/appointments.model.ts";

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

export const createAppointment = (req: Request, res: Response) => {
  const result = appointmentSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      message: "Dados inválidos",
      error: result.error.issues,
    });
  }

  const appointment = insertAppointment(result.data);

  return res.status(201).json({
    message: "Agendamento criado com sucesso",
    appointment,
  });
};

export const getAppointments = (_req: Request, res: Response) => {
  const appointments = selectAppointments();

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

  if (saveAppointment(id, result.data) === 0) {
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

  if (removeAppointment(id) === 0) {
    return res.status(404).json({ message: "Agendamento não encontrado" });
  }

  return res.status(200).json({ message: "Agendamento removido com sucesso" });
};
