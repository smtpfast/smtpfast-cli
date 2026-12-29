import { apiCommand } from "./api.js";
import { loginCommand, logoutCommand, profilesCommand, whoamiCommand } from "./auth.js";
import { catalog } from "./catalog.js";
import { completionCommand } from "./completion.js";
import { domainsConnectCommand } from "./domains-connect.js";
import { domainsVerifyCommand } from "./domains-verify.js";
import { initCommand } from "./init.js";
import { commandsCommand, versionCommand } from "./info.js";
import { logsTailCommand } from "./logs-tail.js";
import { sendCommand } from "./send.js";
import { activateCommand, signupCommand } from "./signup.js";

catalog.top.push(
  sendCommand,
  initCommand,
  signupCommand,
  activateCommand,
  loginCommand,
  logoutCommand,
  whoamiCommand,
  profilesCommand,
  apiCommand,
  commandsCommand,
  completionCommand,
  versionCommand,
);
catalog.extensions.push(domainsConnectCommand, domainsVerifyCommand, logsTailCommand);

export { catalog };
