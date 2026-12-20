import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import {
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
} from 'node:fs';
import { extname, join, parse } from 'node:path';
import sharp from 'sharp';

const SOURCE_DIR = join(process.cwd(), 'public/images/drive');
const OUTPUT_DIR = join(process.cwd(), 'public/images/portfolio');
const MAX_DIMENSION = 1800;
const WEBP_QUALITY = 84;

function slugify(name) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

async function run() {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  const tempDir = join(process.cwd(), `.tmp-portfolio-${Date.now()}`);
  mkdirSync(tempDir, { recursive: true });

  const entries = readdirSync(SOURCE_DIR)
    .filter((file) => !file.startsWith('.'))
    .sort((a, b) => a.localeCompare(b));

  const seenHashes = new Set();
  const manifest = [];
  let totalInputBytes = 0;
  let totalOutputBytes = 0;

  try {
    for (const file of entries) {
      const inputPath = join(SOURCE_DIR, file);
      const buffer = readFileSync(inputPath);
      const hash = createHash('sha256').update(buffer).digest('hex');

      if (seenHashes.has(hash)) {
        console.log(`Skipping duplicate: ${file}`);
        continue;
      }
      seenHashes.add(hash);
      totalInputBytes += buffer.length;

      const ext = extname(file).toLowerCase();
      const baseSlug = slugify(parse(file).name);
      const outputFilename = `${baseSlug}.webp`;
      const outputPath = join(OUTPUT_DIR, outputFilename);

      let sharpInput = inputPath;
      if (ext === '.heic' || ext === '.heif') {
        const tmpPng = join(tempDir, `${baseSlug}.png`);
        execFileSync(
          'ffmpeg',
          [
            '-y',
            '-loglevel',
            'error',
            '-i',
            inputPath,
            '-frames:v',
            '1',
            '-update',
            '1',
            tmpPng,
          ],
          { stdio: 'ignore' },
        );
        sharpInput = tmpPng;
      }

      const info = await sharp(sharpInput)
        .rotate()
        .resize({
          width: MAX_DIMENSION,
          height: MAX_DIMENSION,
          fit: 'inside',
          withoutEnlargement: true,
        })
        .webp({ quality: WEBP_QUALITY, effort: 5 })
        .toFile(outputPath);

      const outSize = statSync(outputPath).size;
      totalOutputBytes += outSize;

      manifest.push({
        source: file,
        src: `/images/portfolio/${outputFilename}`,
        width: info.width,
        height: info.height,
        kb: Math.round(outSize / 1024),
      });
    }
  } finally {
    rmSync(tempDir, { recursive: true, force: true });
  }

  console.log(JSON.stringify(manifest, null, 2));
  console.log(
    `\nProcessed ${manifest.length} unique images: ${(totalInputBytes / 1024 / 1024).toFixed(1)} MB -> ${(totalOutputBytes / 1024 / 1024).toFixed(1)} MB`,
  );
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
