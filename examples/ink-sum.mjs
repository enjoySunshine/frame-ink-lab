import { createHash } from 'node:crypto';
import { Image } from '../lib/index.js';

const smallW = 6;
const smallH = 4;
const smallData = new Uint8Array(smallW * smallH);
for (let i = 0; i < smallData.length; i++) smallData[i] = (i * 4 + 1) % 20;
const card = new Image(smallW, smallH, { colorModel: 'GREY', data: smallData });
for (const row of card.inkSum({ width: 2, height: 2 })) console.log(row.join(' '));

const bigW = 30;
const bigH = 18;
const bigData = new Uint8Array(bigW * bigH);
for (let i = 0; i < bigData.length; i++) bigData[i] = (i * 7 + 2) % 40;
const sheet = new Image(bigW, bigH, { colorModel: 'GREY', data: bigData });
const grid = sheet.inkSum({ width: 3, height: 3 });
const flat = grid.flat();
const bytes = Buffer.alloc(flat.length * 4);
flat.forEach((value, index) => bytes.writeUInt32LE(value, index * 4));
console.log('sheet', createHash('sha256').update(bytes).digest('hex'));
