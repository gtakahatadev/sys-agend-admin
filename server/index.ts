import express, { type Express } from "express";
import cors from "cors";
import {
  createAppointment,
  deleteAppointment,
  getAppointmentById,
  getAppointments,
  updateAppointment,
} from "./controllers/appointments.controller.ts";
const porta = 3000;

const app: Express = express();
app.use(cors());
app.use(express.json());
app.get("/appointments", getAppointments);
app.get("/appointments/:id", getAppointmentById);
app.post("/appointments", createAppointment);
app.put("/appointments/:id", updateAppointment);
app.delete("/appointments/:id", deleteAppointment);

app.listen(porta, () => {
  console.log(`Servidor rodando na porta ${porta}`);
});
