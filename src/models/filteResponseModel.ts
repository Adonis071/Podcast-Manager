import {podCast} from "./squemaData.js";

export interface FilterPodCastModel {
    statusCode: number;
    body: podCast[];
}