# cosmoClickSito

Sito di Manappi, software su misura per piccole attività. È una pagina statica: non c'è nulla da compilare.

- `public/`: il sito. La pagina è `public/index.html`.
- `logo/`: il logo in PNG e SVG.
- `wrangler.jsonc`: dice a Cloudflare Workers di pubblicare la cartella `public` (solo file statici).
- `netlify.toml`: configurazione del vecchio sito su Netlify.

Per provarlo in locale:

    npx serve public

Il numero WhatsApp si trova in `public/index.html` in due punti: la costante `WHATSAPP` e il link nella sezione contatti.

Per pubblicare su https://cosmoclick.cosmoclick.workers.dev:

    npx wrangler deploy

La prima volta serve l'accesso a Cloudflare: `npx wrangler login`. Caricare le modifiche su `main` non aggiorna il sito su Cloudflare: va lanciato il comando.

Il vecchio sito https://manappi.netlify.app è su Netlify. Per non aggiornarlo, metti `[skip netlify]` nel messaggio del commit.
