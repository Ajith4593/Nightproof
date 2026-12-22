import {readFileSync} from 'node:fs';
import {evaluate} from './release.mjs';

if (!process.argv[2]) throw new Error('Usage: node sample/cli.mjs path-to-metrics.json');
const result = evaluate(JSON.parse(readFileSync(process.argv[2],'utf8')));
console.log(JSON.stringify(result, null, 2));
if (result.failed.length) process.exitCode = 1;
