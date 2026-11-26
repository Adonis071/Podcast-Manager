import {IncomingMessage, ServerResponse} from "node:http";
import { serveListPodCast } from "../services/listEpisodes.js";
import {serveListFilterPodCast} from "../services/filterEpisodes.js";
import {ContentType} from "../utils/contentType.js"
import {FilterPodCastModel} from "../models/filteResponseModel.js"
import { StatusCode } from "../utils/statusCode.js";
import { podCast } from "../models/squemaData.js";
import {serveCreatePodCast } from "../services/createEpisode.js";
import {serveUpdatePodCast} from "../services/updateEpisodes.js"
import {deleteEpisode} from "../services/deleteEpisode.js"


//Variável que define o cabeçalho padrão para as respostas HTTP, especificando que o tipo de conteúdo é JSON
const DEFALT_CONTENT = {"Content-type" : ContentType.JSON}

// Função assíncrona que lida com a solicitação para listar todos os podcasts
export const podeCastList = async (req: IncomingMessage, res: ServerResponse) => {
  try{
  // Chama a função serveListPodCast para obter a lista de podcasts e aguarda sua conclusão
  const content = await serveListPodCast();
  // Define o cabeçalho da resposta HTTP com o statusCode obtido do conteúdo e o cabeçalho padrão
  res.writeHead(content.statusCode, DEFALT_CONTENT);
  // Escreve o conteúdo da resposta no corpo da resposta HTTP, convertendo o objeto content em uma string JSON
  res.write(JSON.stringify(content.body)); 
  // Finaliza a resposta HTTP, enviando-a de volta ao cliente
  res.end();
  } catch(error: unknown){
    console.error("[getListEpisodes] erro inesperado", error);
    if(!res.headersSent){
       res.writeHead(StatusCode.INTERNAL_SERVER_ERROR, DEFALT_CONTENT);
       res.end(JSON.stringify({error: "Erro interno no servidor"}))
    }
  }
  
};


// Função assíncrona que lida com a solicitação para filtrar podcasts com base em critérios específicos
export const podeCastFilter = async (req: IncomingMessage,  res: ServerResponse) =>{
  try{
  // Chama a função serveListFilterPodCast passando a URL da solicitação para obter os podcasts filtrados e aguarda sua conclusão
    const content: FilterPodCastModel = await serveListFilterPodCast(req.url);
// Define o cabeçalho da resposta HTTP com o statusCode obtido do conteúdo e o cabeçalho padrão
    res.writeHead(content.statusCode, DEFALT_CONTENT);
    // Escreve o conteúdo da resposta no corpo da resposta HTTP, convertendo o objeto content em uma string JSON
    res.write(JSON.stringify(content.body));
// Finaliza a resposta HTTP, enviando-a de volta ao cliente
    res.end();
  } catch(error: unknown){
    console.error("[podeCastFilter] Erro inesperado:", error);
    if (!res.headersSent){
    
    res.writeHead(StatusCode.INTERNAL_SERVER_ERROR, DEFALT_CONTENT);
    res.end(JSON.stringify({error: "Erro interno no servidor"}))
   }
  }
    
  } 
// Função assíncrona que lida com a solicitação para adicionar um novo podcast
export const podeCastCreate = async (req: IncomingMessage, res: ServerResponse) => {
  try {
    const chunks: Buffer[] = [];

    // Lê os pedaços (chunks) que chegam no corpo da requisição HTTP
    for await (const chunk of req) {
      chunks.push(chunk);
    }

    const rawBody = Buffer.concat(chunks).toString("utf-8");
    const newPodcast: podCast = JSON.parse(rawBody);

    const content = await serveCreatePodCast(newPodcast);
    console.log(content)
    res.writeHead(content.statusCode, DEFALT_CONTENT);
    res.write(JSON.stringify(content.body));
    
    res.end();
  } catch (error) {
    res.writeHead(StatusCode.BAD_REQUEST, DEFALT_CONTENT);
    res.end(JSON.stringify({ error: "Invalid JSON payload" }));
  }
};

export const podeCastUpdate = async (req: IncomingMessage, res: ServerResponse) => {
  try {
    const chunks: Buffer[] = [];

    for await (const chunk of req) {
      chunks.push(chunk);
    }

    const rawBody = Buffer.concat(chunks).toString("utf-8");
    
    const updatedPodcast: podCast = JSON.parse(rawBody);
    const queryString = req.url?.split("?")[1] ?? "";
    const params = new URLSearchParams(queryString);
    const videoId = params.get("videoId") ?? "";

    const content = await serveUpdatePodCast(videoId.trim(), updatedPodcast);

    res.writeHead(content.statusCode, DEFALT_CONTENT);
    res.write(JSON.stringify(content.body));

    res.end();
  } catch (error) {
    res.writeHead(StatusCode.BAD_REQUEST, DEFALT_CONTENT);
    res.end(JSON.stringify({ error: "Invalid JSON payload" }));
  }
};

export const podeCastDelete = async (req: IncomingMessage, res: ServerResponse) => {
  try{
 const content = await deleteEpisode(req.url);
 res.writeHead(content.statusCode, DEFALT_CONTENT);
 res.write(JSON.stringify(content.body));
 res.end();
  } catch(error:unknown){
    console.error("[podeCastDelete] Erro inesperado", error);
    if(!res.headersSent){
      res.writeHead(StatusCode.INTERNAL_SERVER_ERROR, DEFALT_CONTENT);
      res.end(JSON.stringify({error:" Erro interno no servidor."}))
    }
  }
};
