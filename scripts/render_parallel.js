/**
 * 4-Worker Parallel 1080p Playwright + FFmpeg Renderer
 * Usage:
 *   node render_parallel.js --html "file:///path/to/scene.html" --audio "path/to/final_audio.wav" --out "path/to/out.mp4" --duration 600 --fps 24 --workers 4
 */
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

function getArg(name, def) {
  const i = process.argv.indexOf('--' + name);
  return i >= 0 && process.argv[i + 1] ? process.argv[i + 1] : def;
}

const htmlUrl = getArg('html');
const audioPath = getArg('audio');
const outMp4 = getArg('out');
const duration = parseFloat(getArg('duration', '60'));
const fps = parseInt(getArg('fps', '24'), 10);
const workers = parseInt(getArg('workers', '4'), 10);
const pwPath = getArg('playwright', 'C:/Users/numan/Downloads/test/growkaz-stickman-studio/node_modules/playwright');

if (!htmlUrl || !outMp4) {
  console.error('Missing --html or --out');
  process.exit(1);
}

const { chromium } = require(pwPath);

async function renderChunk(idx, startFrame, endFrame, tmpDir) {
  const chunkFile = path.join(tmpDir, `chunk_${idx}.mp4`);
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  await page.goto(htmlUrl, { waitUntil: 'networkidle' });

  const ff = spawn('ffmpeg', [
    '-y', '-f', 'image2pipe', '-vcodec', 'mjpeg', '-r', String(fps), '-i', '-',
    '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '19', '-preset', 'fast',
    chunkFile
  ], { stdio: ['pipe', 'ignore', 'ignore'] });

  for (let f = startFrame; f < endFrame; f++) {
    await page.evaluate((sec) => window.seekTo(sec), f / fps);
    const buf = await page.screenshot({ type: 'jpeg', quality: 90 });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
  }
  ff.stdin.end();
  await new Promise((res, rej) => ff.on('close', c => c === 0 ? res() : rej(new Error(`chunk ${idx} exit ${c}`))));
  await browser.close();
  console.log(`Chunk ${idx} done (${startFrame}..${endFrame})`);
  return chunkFile;
}

(async () => {
  const totalFrames = Math.round(duration * fps);
  const tmpDir = path.join(path.dirname(outMp4), '_chunks_tmp');
  fs.mkdirSync(tmpDir, { recursive: true });

  const step = Math.ceil(totalFrames / workers);
  const tasks = [];
  for (let w = 0; w < workers; w++) {
    const s = w * step;
    const e = Math.min(totalFrames, (w + 1) * step);
    if (s < e) tasks.push(renderChunk(w, s, e, tmpDir));
  }
  const chunks = await Promise.all(tasks);

  const listFile = path.join(tmpDir, 'concat.txt');
  fs.writeFileSync(listFile, chunks.map(c => `file '${c.replace(/\\/g, '/')}'`).join('\n'));

  const ffArgs = ['-y', '-f', 'concat', '-safe', '0', '-i', listFile];
  if (audioPath && fs.existsSync(audioPath)) {
    ffArgs.push('-i', audioPath, '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', outMp4);
  } else {
    ffArgs.push('-c:v', 'copy', outMp4);
  }

  await new Promise((res, rej) => {
    const p = spawn('ffmpeg', ffArgs, { stdio: 'inherit' });
    p.on('close', c => c === 0 ? res() : rej(new Error('concat exit ' + c)));
  });

  fs.rmSync(tmpDir, { recursive: true, force: true });
  console.log('Final rendered:', outMp4);
})();
