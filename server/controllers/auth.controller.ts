import type { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { createClient, getClientByEmail } from "../models/clients.model.ts";
import { keySecret } from "../middlewares/auth.ts";

export const registerAdmin = async (req: Request, res: Response) => {
  const { formPassword, formConfirmPassword, formName, formEmail } =
    req.body ?? {};

  if (typeof formPassword !== "string" || formPassword.length === 0) {
    return res.json({ message: "Informe uma senha" });
  }

  if (formPassword !== formConfirmPassword) {
    return res.status(400).json({ message: "As senhas não coincidem" });
  }

  if (Buffer.byteLength(formPassword, "utf8") > 72) {
    return res.status(400).json({ message: "A senha só pode ter 72 bytes" });
  }

  try {
    const senhaHash = await bcrypt.hash(formPassword, 10);
    createClient(formName, formEmail, senhaHash);
    return res.json({ message: "Dados recebidos com sucesso!" });
  } catch {
    return res.status(500).json({ message: "Não foi possível processar a senha" });
  }
};

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body ?? {};

  if (typeof email !== "string" || typeof password !== "string") {
    return res.status(400).json({ message: "Email e senha são obrigatórios" });
  }

  try {
    const cliente = getClientByEmail(email);

    if (!cliente) {
      return res.status(401).json({ message: "E-mail ou senha incorretos" });
    }

    const passwordMatch = await bcrypt.compare(password, cliente.senha_hash);
    if (!passwordMatch) {
      return res.status(400).json({ message: "Senhas não coincidem" });
    }

    const token = jwt.sign({ email: cliente.email }, keySecret, {
      algorithm: "HS256",
      expiresIn: "15m",
    });

    return res.json({ message: "Login bem-sucedido", token });
  } catch {
    return res.status(500).json({ message: "Erro ao processar login" });
  }
};

export const checkAuthorization = (_req: Request, res: Response) => {
  return res.json({ message: "Acesso autorizado" });
};
