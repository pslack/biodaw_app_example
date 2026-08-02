import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const appRoot = path.resolve(__dirname, '..');
const sdkDistRoot = path.resolve(appRoot, 'node_modules', 'biodaw', 'dist-sdk');
const publicRoot = path.resolve(appRoot, 'public');
const silentCheckSsoFile = path.join('silent-check-sso.html');

if (!fs.existsSync(sdkDistRoot)) {
  throw new Error(`Missing SDK dist files at ${sdkDistRoot}. Run npm install first.`);
}

const source = path.join(sdkDistRoot, silentCheckSsoFile);
const destination = path.join(publicRoot, silentCheckSsoFile);

if (!fs.existsSync(source)) {
  throw new Error(`Missing ${silentCheckSsoFile} in SDK dist output: ${source}`);
}

fs.mkdirSync(path.dirname(destination), { recursive: true });
fs.cpSync(source, destination, { force: true });
console.log(`[sync-sdk-assets] Copied ${silentCheckSsoFile}`);

