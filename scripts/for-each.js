// Runs one npm command in every assignment folder.
import { execSync } from "node:child_process";
import { readdirSync } from "node:fs";

const command = process.argv[2];
const root = new URL("..", import.meta.url);

for (const name of readdirSync(root).filter((entry) => /^\d\d-/.test(entry))) {
  console.log(`\n=== ${name}: npm ${command}`);
  execSync(`npm ${command}`, { cwd: new URL(`${name}/`, root), stdio: "inherit" });
}
