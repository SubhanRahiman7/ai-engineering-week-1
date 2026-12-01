import { agent } from "./agent.js";
import { createApp, ROUTE } from "./app.js";
import { createHelpdeskService } from "./service.js";

const port = process.env.PORT || 3004;
createApp(createHelpdeskService(agent)).listen(port, () => {
  console.log(`POST http://localhost:${port}${ROUTE}`);
});
