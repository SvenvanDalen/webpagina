# Webpagina

Gastenboek op GitHub Pages met een frontend en een backend, zonder eigen server.

Live: https://svenvandalen.github.io/webpagina/

## Hoe het werkt

| Onderdeel | Waar | Wat |
|---|---|---|
| Frontend | `site/` | HTML, CSS en JavaScript die `data/messages.json` tonen |
| Opslag | GitHub Issues | Elk bericht is een issue met een titel die begint met `[bericht]` |
| Backend | `backend/` + GitHub Actions | Leest de issues, bouwt de JSON en publiceert de site |

Na elke push of wijziging aan een issue draait de workflow opnieuw. Dat duurt ongeveer een minuut.

## Modereren

- Je eigen berichten verschijnen direct.
- Berichten van anderen verschijnen pas als je het label `goedgekeurd` toevoegt.
- Verwijderen: sluit de issue of haal het label weg.

## Lokaal

Vereist Node 24.

```
npm test
npm run preview   # http://localhost:8080, zonder berichten
```

## Beperkingen

De backend draait niet live per bezoeker. Voor directe opslag, eigen accounts of
geheime gegevens is een externe dienst nodig (bijvoorbeeld Supabase of Cloudflare Workers).
