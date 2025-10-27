import { join, dirname } from 'node:path';
import { access, constants, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const create = async () => {
  const data = 'I am fresh and young';
  const filePath = join(__dirname, 'files', 'fresh.txt');
 try {
    await access(filePath, constants.F_OK);
    throw new Error('FS operation failed');
  } catch (error) {
    if (error.code === 'ENOENT') {
      await writeFile(filePath, data);
    } else {
      throw new Error('FS operation failed');
    }
  }
};

await create();
