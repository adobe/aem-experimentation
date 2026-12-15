import { readFile } from 'node:fs/promises';
import { proposeSplit } from './proposeSplit.mjs';

try {
  const [configFile, countsFile] = process.argv.slice(2);
  if (!configFile || !countsFile) throw new Error('Usage: node cli.mjs <config.json> <counts.json>');
  const [config, counts] = await Promise.all(
    [configFile, countsFile].map(async (file) => JSON.parse(await readFile(file, 'utf8'))),
  );
  console.log(JSON.stringify(proposeSplit(config, counts), null, 2));
} catch (err) {
  console.error(err.message);
  process.exitCode = 1;
}
