import { Router } from "express";
import {
  createAppointment,
  deleteAppointment,
  getAppointmentById,
  getAppointments,
  updateAppointment,
} from "../controllers/appointments.controller.ts";
import { authenticateToken } from "../middlewares/auth.ts";

export const routerAppointment: Router = Router();

routerAppointment.use(authenticateToken);
routerAppointment.post("/appointments", createAppointment);
routerAppointment.get("/appointments", getAppointments);
routerAppointment.get("/appointments/:id", getAppointmentById);
routerAppointment.put("/appointments/:id", updateAppointment);
routerAppointment.delete("/appointments/:id", deleteAppointment);

export default routerAppointment;
