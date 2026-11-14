import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import husky from "husky";
const root = fileURLToPath(new URL("../../../", import.meta.url));
process.chdir(root);
if (existsSync(".git")) {
  const error = husky();
  if (error) throw new Error(error);
}
