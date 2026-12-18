import db from "../database.ts";

export interface ClientAuthRecord {
  email: string;
  senha_hash: string;
}

export function createClient(name: string, email: string, passwordHash: string) {
  return db
    .prepare(
      "INSERT INTO clients (nome, email, senha_hash) VALUES (?, ?, ?)",
    )
    .run(name, email, passwordHash);
}

export function getClientByEmail(email: string): ClientAuthRecord | undefined {
  return db
    .prepare<[string], ClientAuthRecord>(
      "SELECT email, senha_hash FROM clients WHERE email = ?",
    )
    .get(email);
}