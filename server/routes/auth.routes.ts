import { Router } from "express";
import {
  checkAuthorization,
  login,
  registerAdmin,
} from "../controllers/auth.controller.ts";
import { authenticateToken } from "../middlewares/auth.ts";

const authRouter = Router();

authRouter.post("/admin", registerAdmin);
authRouter.post("/login", login);
authRouter.post("/sys-agend-admin", authenticateToken, checkAuthorization);

export default authRouter;
