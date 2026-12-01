import { agent } from "./agent.js";
import { createApp, ROUTE } from "./app.js";
import { createCareerService } from "./service.js";

const port = process.env.PORT || 3003;
createApp(createCareerService(agent)).listen(port, () => {
  console.log(`POST http://localhost:${port}${ROUTE}`);
});
