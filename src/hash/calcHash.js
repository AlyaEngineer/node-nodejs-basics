import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const calculateHash = async () => {
  const filePath = join(__dirname, 'files', 'fileToCalculateHashFor.txt');

  try {
    const data = await readFile(filePath, 'utf-8');
    const hash = createHash('sha256');
    hash.update(data);
    const digest = hash.digest('hex');
    console.log(digest);
  } catch {
    throw new Error('FS operation failed');
  }
};

await calculateHash();
