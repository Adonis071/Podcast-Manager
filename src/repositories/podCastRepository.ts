// import fs from "fs";
// import path from "path";
// import { podCast } from "../models/squemaData.js";

// const pathData = path.join(__dirname, "../repositories/data.JSON");
// const encoding: BufferEncoding = "utf-8";

// export const repositoryData = async (podeCastName?: string): Promise<podCast[]> => {
//   const rawData = await fs.promises.readFile(pathData, encoding);
//   let jsonData: podCast[] = JSON.parse(rawData);

//   if (podeCastName) {
//     jsonData = jsonData.filter((podCast: podCast) => podCast.podCastName.toLocaleLowerCase() === podeCastName.toLocaleLowerCase().trim());
//   }

//   return jsonData;
// };

// export const repositoryCreatePodcast = async (newPodCast: podCast): Promise<podCast> => {
//   const rawData = await fs.promises.readFile(pathData, encoding);
//   const jsonData: podCast[] = JSON.parse(rawData);

//   jsonData.push(newPodCast);

//   // Escreve os dados atualizados de volta no arquivo JSON, formatando-os com uma indentação de 2 espaços
//   await fs.promises.writeFile(pathData, JSON.stringify(jsonData, null, 2), encoding);

//   // Retorna o novo podcast adicionado
//   return newPodCast;
// };

// //
// export const repositoryUpdatePodcast = async (
//   updatedPodCast: podCast
// ): Promise<podCast | null> => {
//   const rawData = await fs.promises.readFile(pathData, encoding);
//   const jsonData: podCast[] = JSON.parse(rawData);

//   const index = jsonData.findIndex(
//     (item) => item.videoId === updatedPodCast.videoId
//   );

//   // Se não encontrar o episódio, retorna null para o Service devolver 404
//   if (index === -1) {
//     return null;
//   }

//   jsonData[index] = updatedPodCast;
// //
//   await fs.promises.writeFile(pathData, JSON.stringify(jsonData, null, 2), encoding);
//   return updatedPodCast;
// };

// export const repositoryDeletePodCast = async(videoId:string): Promise<podCast | null> =>{
// const rawData = await fs.promises.readFile(pathData, encoding);
// const jsonData: podCast[] = JSON.parse(rawData);

// const index = jsonData.findIndex((item) => item.videoId === videoId);
// if (index === -1) {
//   return null;
// }
// // Remove o item do array e armazena o item removido
// const [deletePodCast] = jsonData.splice(index, 1); 
// await fs.promises.writeFile(pathData, JSON.stringify(jsonData, null, 2), encoding);
// return deletePodCast; 
// };





// Importa a ligação (Pool) ao PostgreSQL que criámos em src/database/connection.ts
import { pool } from "../dataBase/connection.js";

// Importa a interface/modelo que define a estrutura de um episódio de podcast
import { podCast } from "../models/squemaData.js";

// ---------------------------------------------------------------------------
// 1. LISTAR / FILTRAR (GET)
// ---------------------------------------------------------------------------
export const repositoryData = async (
  podCastName?: string
): Promise<podCast[]> => {
  // Se foi passado um nome para filtrar (ex: ?p=flow)
  if (podCastName) {
    // ILIKE faz a comparação ignorando maiúsculas e minúsculas (ex: "Flow" == "flow")
    // $1 é um parâmetro seguro (evita ataques de SQL Injection)
    // "AS" converte os nomes das colunas (snake_case) para o formato do TypeScript (camelCase)
    const query = `
      SELECT
        podcast_name AS "podCastName",
        episode,
        video_id AS "videoId",
        categories
      FROM podcasts
      WHERE podcast_name ILIKE $1
    `;

    // Executa a query passando o nome limpo (sem espaços extra) no lugar do $1
    const result = await pool.query<podCast>(query, [podCastName.trim()]);
    return result.rows;
  }

  // Se não veio filtro, devolve todos os episódios guardados na tabela
  const query = `
    SELECT
      podcast_name AS "podCastName",
      episode,
      video_id AS "videoId",
      categories
    FROM podcasts
  `;

  const result = await pool.query<podCast>(query);
  return result.rows;
};

// ---------------------------------------------------------------------------
// 2. CRIAR (POST)
// ---------------------------------------------------------------------------
export const repositoryCreatePodcast = async (
  newPodcast: podCast
): Promise<podCast> => {
  // INSERT INTO insere uma nova linha na tabela 
  // RETURNING devolve logo o registo acabado de criar já no formato camelCase
  const query = `
    INSERT INTO podcasts (podcast_name, episode, video_id, categories)
    VALUES ($1, $2, $3, $4)
    RETURNING
      podcast_name AS "podCastName",
      episode,
      video_id AS "videoId",
      categories
  `;

  // Array com os valores que vão substituir $1, $2, $3 e $4 pela ordem exata
  const values = [
    newPodcast.podCastName,
    newPodcast.episode,
    newPodcast.videoId,
    newPodcast.categories,
  ];

  const result = await pool.query<podCast>(query, values);

  // Devolve o primeiro (e único) objeto inserido
  return result.rows[0];
};

// ---------------------------------------------------------------------------
// 3. ATUALIZAR (PUT)
// ---------------------------------------------------------------------------
export const repositoryUpdatePodcast = async (
  videoId: string,
  updatedData: Partial<podCast>
): Promise<podCast | null> => {
  // COALESCE($1, coluna): se o novo valor vier undefined/null, mantém o valor antigo da coluna
  const query = `
    UPDATE podcasts
    SET
      podcast_name = COALESCE($1, podcast_name),
      episode      = COALESCE($2, episode),
      categories   = COALESCE($3, categories)
    WHERE video_id = $4
    RETURNING
      podcast_name AS "podCastName",
      episode,
      video_id AS "videoId",
      categories
  `;

  const values = [
    updatedData.podCastName ?? null,
    updatedData.episode ?? null,
    updatedData.categories ?? null,
    videoId,
  ];

  const result = await pool.query<podCast>(query, values);

  // Se não encontrou nenhum episódio com esse video_id, devolve null (gera 404 no Service)
  return result.rows[0] || null;
};

// ---------------------------------------------------------------------------
// 4. APAGAR (DELETE)
// ---------------------------------------------------------------------------
export const repositoryDeletePodcast = async (
  videoId: string
): Promise<podCast | null> => {
  // DELETE FROM remove a linha correspondente ao video_id e devolve o objeto apagado
  const query = `
    DELETE FROM podcasts
    WHERE video_id = $1
    RETURNING
      podcast_name AS "podCastName",
      episode,
      video_id AS "videoId",
      categories
  `;

  const result = await pool.query<podCast>(query, [videoId]);

  // Se não existia nenhum registo com esse ID, devolve null (gera 404 no Service)
  return result.rows[0] || null;
};