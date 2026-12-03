// Backend logic: GitHub Issues are the database.
export const PREFIX = '[bericht]';
export const APPROVED_LABEL = 'goedgekeurd';
const MAX_LENGTH = 500;

// Only the owner's messages and approved ones reach the site.
export function toMessages(issues) {
  return issues
    .filter((i) => !i.pull_request && i.title.startsWith(PREFIX))
    .filter((i) => i.author_association === 'OWNER' || i.labels.some((l) => l.name === APPROVED_LABEL))
    .map((i) => ({
      id: i.number,
      author: i.user.login,
      text: (i.body ?? '').trim().slice(0, MAX_LENGTH),
      date: i.created_at,
    }))
    .filter((m) => m.text)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export async function fetchIssues(fetchFn, repo, token) {
  const all = [];
  for (let page = 1; ; page++) {
    const res = await fetchFn(`https://api.github.com/repos/${repo}/issues?state=open&per_page=100&page=${page}`, {
      headers: { Accept: 'application/vnd.github+json', Authorization: `Bearer ${token}` },
    });
    if (!res.ok) throw new Error(`GitHub API gaf status ${res.status}`);
    const batch = await res.json();
    all.push(...batch);
    if (batch.length < 100) return all;
  }
}
