import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
dotenv.config();
// This module exports the directory name of the current module
const __filename = fileURLToPath(import.meta.url);
// Get the directory name of the current module
export const __dirname = path.dirname(__filename);
export const getEnvVar = (key) => {
    const value = process.env[key];
    if (!value) {
        throw new Error(`Missing environment variable ${key}`);
    }
    return value;
};
//tsc --target ES2020 --module nodenext ./src/util/util.ts
//# sourceMappingURL=util.js.map