import express, { type Express } from "express";
import cors from "cors";
import authRouter from "./routes/auth.routes.ts";
import routerAppointment from "./routes/appointments.routes.ts";
const porta = 3000;

const app: Express = express();
app.use(cors());
app.use(express.json());
app.use(authRouter);
app.use(routerAppointment);
app.listen(porta, () => {
  console.log(`Servidor rodando na porta ${porta}`);
});
