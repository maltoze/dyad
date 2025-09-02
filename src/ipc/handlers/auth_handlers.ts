import { readSettings } from "../../main/settings";
import { createLoggedHandler } from "./safe_handle";
import log from "electron-log";

const logger = log.scope("auth_handlers");
const handle = createLoggedHandler(logger);

export function registerAuthHandlers() {
  handle("get-token", async (): Promise<string> => {
    const settings = await readSettings();
    return settings.deployAI?.token?.value || "";
  });
}
