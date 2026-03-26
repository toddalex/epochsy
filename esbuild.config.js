const esbuild = require('esbuild');
const fs = require('fs');
const path = require('path');

const isWatch = process.argv.includes('--watch');
const dist = path.resolve(__dirname, 'dist');

fs.mkdirSync(dist, { recursive: true });
fs.mkdirSync(path.join(dist, 'icons'), { recursive: true });

const staticFiles = [
  ['src/popup/index.html', 'popup.html'],
  ['src/styles/popup.css', 'popup.css'],
  ['manifest.json', 'manifest.json'],
];

const iconFiles = fs.readdirSync('src/icons').filter(f => f.endsWith('.png'));

function copyStatic() {
  for (const [src, dest] of staticFiles) {
    fs.copyFileSync(src, path.join(dist, dest));
  }
  for (const icon of iconFiles) {
    fs.copyFileSync(path.join('src/icons', icon), path.join(dist, 'icons', icon));
  }
}

copyStatic();

const config = {
  entryPoints: ['src/popup/main.js'],
  bundle: true,
  outfile: path.join(dist, 'popup.js'),
  format: 'iife',
  target: ['chrome100'],
  minify: !isWatch,
  sourcemap: isWatch ? 'inline' : false,
};

if (isWatch) {
  esbuild.context(config).then(async (ctx) => {
    await ctx.watch();
    console.log('Watching for changes...');
    for (const [src] of staticFiles) {
      fs.watchFile(src, { interval: 500 }, () => {
        copyStatic();
        console.log(`Static files updated.`);
      });
    }
  });
} else {
  esbuild.build(config).then(() => console.log('Build complete.'));
}
