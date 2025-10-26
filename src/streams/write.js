import { createWriteStream } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const write = async () => {
  const filePath = join(__dirname, 'files', 'fileToWrite.txt');
  const writableStream = createWriteStream(filePath);

  process.stdin.pipe(writableStream);

  writableStream.on('finish', () => {
    console.log('Writing finished');
  });

  writableStream.on('error', () => {
    console.error('FS operation failed');
  });
};

await write();
