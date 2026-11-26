import * as http from "node:http";
import {podeCastList, podeCastFilter, podeCastDelete } from "./controller/podCastAplication.js";
import { Routes } from "./routes/route.js";
import {HttpMethod} from "./utils/httpMethod.js"
import { podeCastCreate } from "./controller/podCastAplication.js";
import {podeCastUpdate} from "./controller/podCastAplication.js"
import { StatusCode, } from "./utils/statusCode.js";
import {ContentType} from "./utils/contentType.js"

const DEFALT_CONTENT = {"Content-type" : ContentType.JSON}

export const app = http.createServer(async (req, res) => {
 
    const [baseUrl, queryString] = req.url?.split("?") || ["", ""];
    console.log("Chegou:", req.method, baseUrl);
   
   if(req.method === HttpMethod.GET && baseUrl === Routes.LIST) {
    await podeCastList(req, res);
    return
   }
   if(req.method === HttpMethod.GET && baseUrl === Routes.FILTER) {
    await podeCastFilter(req, res);
    return
   }
  if (req.method === HttpMethod.POST && baseUrl === Routes.CREATE) {
  await podeCastCreate(req, res);
  return
};
if (req.method === HttpMethod.PUT && baseUrl === Routes.UPDATE) {
  await podeCastUpdate(req, res);
  return;
}
if(req.method === HttpMethod.DELETE && baseUrl === Routes.DELETE) {
  await podeCastDelete(req, res);
  return;
}

// 👇 Se não bater com nenhuma rota acima, fecha a conexão com 404 em vez de travar
  res.writeHead(StatusCode.NOT_FOUND, DEFALT_CONTENT);
  res.end(JSON.stringify({ error: `Rota não encontrada: ${req.method} ${baseUrl}` }));
});

