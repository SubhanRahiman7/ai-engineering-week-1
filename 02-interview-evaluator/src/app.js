import { createJsonApp } from "./http.js";
import { validate } from "./validate.js";

export const ROUTE = "/interview/evaluate";

export const createApp = (generate) => createJsonApp({ route: ROUTE, validate, generate });
