import { podCast } from "../models/squemaData.js";
import { FilterPodCastModel } from "../models/filteResponseModel.js";
import { repositoryCreatePodcast, repositoryData } from "../repositories/podCastRepository.js";
import { StatusCode } from "../utils/statusCode.js";

// Função assíncrona que lida com a criação de um novo podcast
export const serveCreatePodCast = async (
  newPodcast: podCast
): Promise<FilterPodCastModel> => {
  // Inicializa o DTO de resposta com valores padrão
  let responseFormat: FilterPodCastModel = {
    statusCode: 0,
    body: [],
  };



if (!newPodcast.podCastName || !newPodcast.episode || !newPodcast.videoId) {
    responseFormat.statusCode = StatusCode.BAD_REQUEST;
    return responseFormat;
  }

  const allPodcasts = await repositoryData();
  const alreadyExists = allPodcasts.some(
    // Verifica se o podcast já existe com base no videoId
    (item) => item.videoId === newPodcast.videoId
  );
// Verifica se o podcast já existe com base no videoId
  if (alreadyExists) {
    responseFormat.statusCode = StatusCode.CONFLICT;
    return responseFormat;
  }

  const created = await repositoryCreatePodcast(newPodcast);
// Atualiza o DTO de resposta com o statusCode e o corpo contendo o novo podcast criado
  responseFormat.statusCode = StatusCode.CREATED;
  responseFormat.body = [created];

  return responseFormat;
}

