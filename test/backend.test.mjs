import { test } from 'node:test';
import assert from 'node:assert/strict';
import { toMessages, fetchIssues } from '../backend/messages.mjs';

const issue = (over = {}) => ({
  number: 1,
  title: '[bericht] Hallo',
  body: 'Eerste bericht',
  user: { login: 'bezoeker' },
  author_association: 'NONE',
  labels: [],
  created_at: '2026-12-03T10:00:00Z',
  ...over,
});

test('publishes an approved visitor message', () => {
  assert.deepEqual(toMessages([issue({ labels: [{ name: 'goedgekeurd' }] })]), [
    { id: 1, author: 'bezoeker', text: 'Eerste bericht', date: '2026-12-03T10:00:00Z' },
  ]);
});

test('hides a visitor message without approval', () => {
  assert.deepEqual(toMessages([issue()]), []);
});

test('publishes the owner without approval', () => {
  assert.equal(toMessages([issue({ author_association: 'OWNER' })]).length, 1);
});

test('ignores ordinary issues and pull requests', () => {
  const labels = [{ name: 'goedgekeurd' }];
  assert.deepEqual(toMessages([issue({ title: 'Bug', labels }), issue({ pull_request: {}, labels })]), []);
});

test('skips empty bodies, truncates long ones and sorts newest first', () => {
  const owner = { author_association: 'OWNER' };
  const out = toMessages([
    issue({ ...owner, number: 1, body: 'a'.repeat(600) }),
    issue({ ...owner, number: 2, body: null }),
    issue({ ...owner, number: 3, created_at: '2026-12-04T10:00:00Z' }),
  ]);
  assert.deepEqual(out.map((m) => m.id), [3, 1]);
  assert.equal(out[1].text.length, 500);
});

test('fetches every page of open issues', async () => {
  const urls = [];
  const fakeFetch = async (url) => {
    urls.push(url);
    const page = Number(new URL(url).searchParams.get('page'));
    return { ok: true, json: async () => Array(page === 1 ? 100 : 2).fill({}) };
  };
  assert.equal((await fetchIssues(fakeFetch, 'a/b', 't')).length, 102);
  assert.equal(urls.length, 2);
});

test('fails loudly when GitHub returns an error', async () => {
  const fakeFetch = async () => ({ ok: false, status: 403 });
  await assert.rejects(fetchIssues(fakeFetch, 'a/b', 't'), /403/);
});
