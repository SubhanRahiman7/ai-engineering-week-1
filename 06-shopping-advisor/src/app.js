import { createJsonApp } from "./http.js";
import { validate } from "./validate.js";

export const ROUTE = "/shopping/chat";

export const createApp = (generate) => createJsonApp({ route: ROUTE, validate, generate });
