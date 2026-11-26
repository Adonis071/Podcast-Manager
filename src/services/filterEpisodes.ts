import {repositoryData} from "../repositories/podCastRepository.js"
import { FilterPodCastModel } from "../models/filteResponseModel.js";
import { StatusCode } from "../utils/statusCode.js";


export const  serveListFilterPodCast = async (podeCastName:string | undefined): Promise<FilterPodCastModel> => {
    let responseFormat : FilterPodCastModel = {
        statusCode:0,
        body: []
    }

const rawParam = podeCastName?.split("?p=")?.[1];
const queryString = rawParam ? rawParam.trim() : "";
 if(!queryString){
   responseFormat.statusCode = StatusCode.BAD_REQUEST;
   return responseFormat;
 }
 const data =  await repositoryData(queryString);

 responseFormat = data.length !== 0 ? {statusCode:StatusCode.OK, body:data} : {statusCode:StatusCode.NO_CONTENT, body:[]};

 
 return responseFormat;
}

