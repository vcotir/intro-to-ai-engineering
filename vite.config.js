import { spawn } from "node:child_process";
import { defineConfig } from "vite";

function startExpressServer() {
  let serverProcess;
  let isCleaningUp = false;

  const cleanup = () => {
    if (!serverProcess || isCleaningUp) {
      return;
    }

    isCleaningUp = true;
    serverProcess.kill("SIGTERM");
    serverProcess = undefined;
    isCleaningUp = false;
  };

  return {
    name: "start-express-server",
    configureServer() {
      if (serverProcess) {
        return;
      }

      serverProcess = spawn("node", ["--watch", "server.js"], {
        stdio: "inherit",
      });

      serverProcess.on("exit", () => {
        serverProcess = undefined;
      });

      process.once("exit", cleanup);
      process.once("SIGINT", cleanup);
      process.once("SIGTERM", cleanup);
    },
  };
}

export default defineConfig({
	server: {
		proxy: {
			"/response": "http://localhost:3000",
		},
	},
	plugins: [
		startExpressServer()
	]
});
