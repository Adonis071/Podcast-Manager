import { podCast } from "../models/squemaData.js";
import { FilterPodCastModel } from "../models/filteResponseModel.js";
import { repositoryUpdatePodcast } from "../repositories/podCastRepository.js";
import { StatusCode } from "../utils/statusCode.js";


export const serveUpdatePodCast = async (videoId: string,
  updatedPodcast: podCast
): Promise<FilterPodCastModel> => {
  let responseFormat: FilterPodCastModel = {
    statusCode: 0,
    body: [],
  };

  // 1. Valida campos obrigatórios
  const isValidStrings =
    typeof videoId === "string" && videoId.trim() !== "" &&
    typeof updatedPodcast?.podCastName === "string" && updatedPodcast.podCastName.trim() !== "" &&
    typeof updatedPodcast?.episode === "string" && updatedPodcast.episode.trim() !== "" &&
    typeof updatedPodcast?.videoId === "string" && updatedPodcast.videoId.trim() !== "";

  const isValidCategories =
    Array.isArray(updatedPodcast?.categories) &&
    updatedPodcast.categories.length > 0 &&
    updatedPodcast.categories.every((cat) => typeof cat === "string" && cat.trim() !== "");

  if (!isValidStrings || !isValidCategories) {
    responseFormat.statusCode = StatusCode.BAD_REQUEST;
    return responseFormat;
  }

  // 2. Sanitização
  const sanitizedPodcast: podCast = {
    podCastName: updatedPodcast.podCastName.trim(),
    episode: updatedPodcast.episode.trim(),
    videoId: updatedPodcast.videoId.trim(),
    categories: updatedPodcast.categories.map((cat) => cat.trim()),
  };

  // 3. Tenta atualizar no Repository
  const updated = await repositoryUpdatePodcast(videoId.trim(), sanitizedPodcast);

  if (!updated) {
    responseFormat.statusCode = StatusCode.NOT_FOUND;
    return responseFormat;
  }

  responseFormat.statusCode = StatusCode.OK;
  responseFormat.body = [updated];

  return responseFormat;
};