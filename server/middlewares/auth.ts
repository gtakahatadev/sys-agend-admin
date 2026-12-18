import { randomBytes } from "node:crypto";
import type { RequestHandler } from "express";
import jwt from "jsonwebtoken";

export const keySecret = randomBytes(32).toString("hex");

export const authenticateToken: RequestHandler = (req, res, next) => {
  const authorization = req.headers.authorization;

  if (!authorization || !authorization.startsWith("Bearer ")) {
    res.status(401).json({ message: "Token não fornecido ou inválido" });
    return;
  }

  try {
    jwt.verify(authorization.slice(7), keySecret, { algorithms: ["HS256"] });
    next();
  } catch {
    res
      .status(401)
      .json({ message: "Token inválido ou expirado, tente novamente" });
  }
};
