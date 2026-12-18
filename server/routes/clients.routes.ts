import { Router } from "express";
import { createClient, getClients } from "../controllers/clients.controller";

const router: Router = Router();

router.post("/clients", createClient);
router.get("/clients", getClients);
router.get("/clients/:id", getClients);
router.patch("/clients/:id", createClient);
router.delete("/clients/:id", createClient);

export default router;
