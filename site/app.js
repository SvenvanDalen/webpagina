import { newMessageUrl } from './lib.js';

const $ = (id) => document.getElementById(id);
const format = new Intl.DateTimeFormat('nl-NL', { dateStyle: 'long', timeStyle: 'short' });

function element(tag, text) {
  const node = document.createElement(tag);
  node.textContent = text; // never innerHTML: messages come from strangers
  return node;
}

try {
  const res = await fetch('data/messages.json', { cache: 'no-store' });
  if (!res.ok) throw new Error(res.status);
  const { repo, builtAt, messages } = await res.json();

  $('messages').replaceChildren(
    ...messages.map((m) => {
      const item = element('li', '');
      item.append(element('p', m.text), element('small', `${m.author} · ${format.format(new Date(m.date))}`));
      return item;
    }),
  );
  $('status').textContent = messages.length ? '' : 'Nog geen berichten.';
  $('built').textContent = `Laatst bijgewerkt: ${format.format(new Date(builtAt))}`;

  if (repo) {
    $('send').disabled = false;
    $('form').addEventListener('submit', (event) => {
      event.preventDefault();
      const text = $('text').value;
      if (text.trim()) window.open(newMessageUrl(repo, text), '_blank', 'noopener');
    });
  }
} catch {
  $('status').textContent = 'Berichten konden niet worden geladen.';
}
