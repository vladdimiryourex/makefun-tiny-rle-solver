import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
const [file] = readdirSync('/input');
writeFileSync('/output/' + file.slice(0, -2) + 'out', readFileSync('/input/' + file, 'utf8').split('\n').slice(1).map((line) => line.replace(/(.)\1*/g, (b, c) => b.length + c)).join('\n'));
