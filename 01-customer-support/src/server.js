import { createApp, ROUTE } from "./app.js";
import { generateReply } from "./gemini.js";

const port = process.env.PORT || 3001;
createApp(generateReply).listen(port, () => {
  console.log(`POST http://localhost:${port}${ROUTE}`);
});
