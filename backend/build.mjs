// Copies the frontend to _site/ and writes the data it reads.
import { cp, mkdir, rm, writeFile } from 'node:fs/promises';
import { fetchIssues, toMessages } from './messages.mjs';

const root = new URL('../', import.meta.url);
const out = new URL('_site/', root);
const { GITHUB_REPOSITORY: repo, GITHUB_TOKEN: token } = process.env;

const messages = repo && token ? toMessages(await fetchIssues(fetch, repo, token)) : [];

await rm(out, { recursive: true, force: true });
await cp(new URL('site/', root), out, { recursive: true });
await mkdir(new URL('data/', out), { recursive: true });
await writeFile(
  new URL('data/messages.json', out),
  JSON.stringify({ repo: repo ?? null, builtAt: new Date().toISOString(), messages }, null, 2),
);
console.log(`Gebouwd met ${messages.length} bericht(en).`);
