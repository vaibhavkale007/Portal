import dotenv from "dotenv";
import dns from "node:dns";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
export const PROJECT_ROOT = path.resolve(path.dirname(__filename), "../..");

dotenv.config({ path: path.resolve(PROJECT_ROOT, ".env") });
dotenv.config({ path: path.resolve(PROJECT_ROOT, "backend", ".env") });

// Node on Windows can fail SRV lookups for mongodb+srv URIs
dns.setServers(["8.8.8.8", "8.8.4.4", "1.1.1.1"]);
