import express, { type Express, type Request, type Response } from "express";
import cors from "cors";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
const porta = 3000;
import db from "./database.ts";
import { randomBytes } from "node:crypto";
const keySecret = randomBytes(32).toString("hex");
import * as z from "zod";

const app: Express = express();
app.use(cors());
app.use(express.json());

app.get("/", (_req: Request, res: Response) => {
  res.send("Hello World!");
});

app.get("/test", (_req: Request, res: Response) => {
  res.send("testando rota 2");
});

//Rota responsável pela página SignIn
app.post("/admin", async (req: Request, res: Response) => {
  const { formPassword, formConfirmPassword } = req.body ?? {};
  //armanezar const do banco de dados
  const { formName, formEmail } = req.body ?? {};

  //tipo de dado, utf8, o tipo de tamanho de memória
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

    console.log("hash da senha: ", senhaHash);

    db.prepare(
      "INSERT INTO clients (nome, email, senha_hash) VALUES (?, ?, ?)",
    ).run(formName, formEmail, senhaHash);
    res.json({ message: "Dados recebidos com sucesso!" });
  } catch (error) {
    res.status(500).json({ message: "Não foi possível processar a senha" });
  }
});

//Interface dos dados da página login
interface Cliente {
  email: string;
  senha_hash: string;
}

//rota para login
app.post("/login", async (req: Request, res: Response) => {
  const { email, password } = req.body ?? {};

  if (typeof email !== "string" || typeof password !== "string") {
    res.status(400).json({ message: "Email e senha são obrigatórios" });
    return;
  }

  try {
    const cliente =
      (db
        .prepare("SELECT email, senha_hash FROM clients WHERE email = ?")
        .get(email) as Cliente) || undefined;

    if (!cliente) {
      return res.status(401).json({ message: "E-mail ou senha incorretos" });
    }

    const passwordMatch = await bcrypt.compare(password, cliente.senha_hash);

    if (!passwordMatch) {
      return res.status(400).json({ message: "Senhas não coincidem" });
    }

    //token: assinatura
    const token = jwt.sign({ email: cliente.email }, keySecret, {
      algorithm: "HS256",
      expiresIn: "15m",
    });

    return res.json({ message: "Login bem-sucedido", token });
  } catch (error) {
    return res.status(500).json({ message: "Erro ao processar login" });
  }
});

//criação da rota privada para enviar autorização ao frontend para acessar o sistema
app.post("/sys-agend-admin", async (req: Request, res: Response) => {
  const authorization = req.headers.authorization;

  if (!authorization || !authorization.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Token não fornecido ou inválido" });
  }

  const token = authorization.slice(7);

  try {
    jwt.verify(token, keySecret, { algorithms: ["HS256"] });
    return res.json({ message: "Acesso autorizado" });
  } catch (error) {
    return res
      .status(401)
      .json({ message: "Token inválido ou expirado, tente novamente" });
  }
});

app.post("/appointments", (req: Request, res: Response) => {
  const { name, email, date, time, service } = req.body;
  const schema = z.object({
    name: z.string().min(2).max(100),
    email: z.email(),
    date: z.iso.date(),
    time: z.iso.time(),
    service: z.string().min(2).max(100),
  });

  const { error } = schema.safeParse({ name, email, date, time, service });

  if (error) {
    return res.status(400).json({ message: "Dados inválidos", error });
  }
  return res.status(200).json({
    message: "Dados do agendamento recebidos com sucesso!",
  });

  // Process the valid appointment data here
});

app.listen(porta, () => {
  console.log(`Servidor rodando na porta ${porta}`);
});
