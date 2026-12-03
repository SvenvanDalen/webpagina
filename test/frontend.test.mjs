import { test } from 'node:test';
import assert from 'node:assert/strict';
import { newMessageUrl } from '../site/lib.js';

test('builds a prefilled GitHub issue link', () => {
  const url = new URL(newMessageUrl('a/b', '  Hoi & doei #1  '));
  assert.equal(url.origin + url.pathname, 'https://github.com/a/b/issues/new');
  assert.equal(url.searchParams.get('title'), '[bericht] Hoi & doei #1');
  assert.equal(url.searchParams.get('body'), 'Hoi & doei #1');
});
