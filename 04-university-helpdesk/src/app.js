import { createJsonApp } from "./http.js";
import { validate } from "./validate.js";

export const ROUTE = "/helpdesk/chat";

export const createApp = (generate) => createJsonApp({ route: ROUTE, validate, generate });
