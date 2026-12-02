import * as fs from 'node:fs';
import * as path from 'node:path';

import solvePart1 from './solution1';
import solvePart2 from './solution2';

const useTestInput = process.argv.includes('-test');
const inputFile = useTestInput ? 'test_input.txt' : 'input.txt';
const inputPath = path.join(__dirname, inputFile);
const input = fs.readFileSync(inputPath, 'utf8').replace(/\r\n?/g, '\n');
const lines = input === '' ? [] : input.replace(/\n$/, '').split('\n');

console.log(`Eingabe: ${inputFile}`);
console.log(`Teil 1: ${solvePart1(lines)}`);
console.log(`Teil 2: ${solvePart2(lines)}`);
