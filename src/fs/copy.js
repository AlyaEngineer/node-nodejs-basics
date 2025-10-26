import { access, constants, mkdir, readdir, copyFile } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const copy = async () => {
  const sourceDir = join(__dirname, 'files');
  const copiedDir = join(__dirname, 'files_copy');

  try {
    await access(sourceDir, constants.F_OK);

    try {
      await access(copiedDir, constants.F_OK);
      throw new Error('FS operation failed');
    } catch (error) {
      if (error.code !== 'ENOENT') throw error;
    }

    await mkdir(copiedDir, { recursive: true });

    const files = await readdir(sourceDir);

    for (const file of files) {
      const srcPath = join(sourceDir, file);
      const newPath = join(copiedDir, file);
      await copyFile(srcPath, newPath);
    }

  } catch {
    throw new Error('FS operation failed');
  }
};

await copy();
