// Importa a classe Pool da biblioteca "pg" (node-postgres)
// O Pool gerencia um conjunto de conexões reutilizáveis com o banco de dados
import { Pool } from "pg";

// Cria e exporta a instância do Pool para ser importada no Repository
export const pool = new Pool({
  // Lê a variável DATABASE_URL no arquivo .env
  connectionString: process.env.DATABASE_URL,
});