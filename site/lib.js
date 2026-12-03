export function newMessageUrl(repo, text) {
  const message = text.trim();
  const params = new URLSearchParams({ title: `[bericht] ${message.slice(0, 50)}`, body: message });
  return `https://github.com/${repo}/issues/new?${params}`;
}
