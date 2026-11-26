import { FilterPodCastModel } from "../models/filteResponseModel.js";
import {repositoryData} from "../repositories/podCastRepository.js"
import {StatusCode} from "../utils/statusCode.js"


export const  serveListPodCast = async (): Promise<FilterPodCastModel> => {
// Inicializa o objeto de resposta (DTO) com valores padrão seguindo o contrato 
 let responseFormat: FilterPodCastModel = {
            statusCode:0,
            body: []
        }

 // Chama a função repositoryData para obter os dados do repositório       
 const data =  await repositoryData();
 // Atualiza o objeto de resposta (DTO) com os dados obtidos do repositório e define o statusCode com base na quantidade de dados retornados
responseFormat = {
            statusCode: data.length !== 0 ? StatusCode.OK : StatusCode.NO_CONTENT,
            body: data
        };
 // Retorna o objeto de resposta (DTO) atualizado para o meu controller, que será enviado como resposta para o cliente       
 return responseFormat;
}