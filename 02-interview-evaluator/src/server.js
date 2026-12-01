import { createApp, ROUTE } from "./app.js";
import { evaluateAnswer } from "./llm.js";

const port = process.env.PORT || 3002;
createApp(evaluateAnswer).listen(port, () => {
  console.log(`POST http://localhost:${port}${ROUTE}`);
});
