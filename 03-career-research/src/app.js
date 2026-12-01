import { createJsonApp } from "./http.js";
import { validate } from "./validate.js";

export const ROUTE = "/career/analyze";

export const createApp = (generate) => createJsonApp({ route: ROUTE, validate, generate });
