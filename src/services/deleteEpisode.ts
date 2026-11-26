import {repositoryDeletePodcast} from "../repositories/podCastRepository.js";
import {StatusCode} from "../utils/statusCode.js";
import {FilterPodCastModel} from "../models/filteResponseModel.js"
import { url } from "inspector/promises";


export const deleteEpisode = async (url: string | undefined): Promise<FilterPodCastModel> => {
    // Extrai o videoId da URL fornecida, assumindo que a URL tem o formato "/delete?videoId=123"
    let responseFormat: FilterPodCastModel = {
        statusCode: 0,
        body: []
    };


//extrai apenas oque vem depois da interrogação na url, que é o videoId
const queryString= url?.split("?")[1] || "";
const params = new URLSearchParams(queryString);
const videoId = params.get("videoId")?.trim();

const deleted = await repositoryDeletePodcast(videoId || "");

if(!videoId){
    responseFormat.statusCode = StatusCode.BAD_REQUEST;
    responseFormat.body = [];
    return responseFormat;
};

if(!deleted){
    responseFormat.statusCode = StatusCode.NOT_FOUND;
    responseFormat.body = [];
    return responseFormat;
}

responseFormat.statusCode = StatusCode.OK;
responseFormat.body = [deleted];
return responseFormat;

}