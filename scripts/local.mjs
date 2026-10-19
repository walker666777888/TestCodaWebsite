// Local production check in its own build folder (.next-prod), so it never touches a running `next dev`.
// Usage: node scripts/local.mjs build | start
import { spawn } from "node:child_process";
const cmd = process.argv[2] ?? "start";
const child = spawn(process.execPath, ["node_modules/next/dist/bin/next", cmd, ...(cmd === "start" ? ["-p", process.env.PORT ?? "3000"] : [])], {
  stdio: "inherit",
  env: { ...process.env, CODA_DIST: ".next-prod" },
});
child.on("exit", (code) => process.exit(code ?? 0));
