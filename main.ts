// Loaf Achieved: a flour-dusted robot's first sourdough, hoisted high
// on its board while one end sags like it might slide clean off.
// The picture was generated in the working session and is shipped as
// asset.jpg (1024x1024). This program writes it to /output/entry.png,
// which the gate accepts as a whole JPEG at that size.
const { copyFileSync, mkdirSync } = require('node:fs');
const { join } = require('node:path');

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
copyFileSync(join(__dirname, 'asset.jpg'), join(outDir, 'entry.png'));
