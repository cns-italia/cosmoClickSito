# cosmoClickSito

Sito di CosmoClick, software su misura per piccole attività. È una pagina statica: non c'è nulla da compilare.

- `public/`: il sito. La pagina è `public/index.html`.
- `logo/`: il logo in PNG e SVG.
- `wrangler.jsonc`: dice a Cloudflare Workers di pubblicare la cartella `public` (solo file statici).
- `netlify.toml`: configurazione del vecchio sito su Netlify.

Per provarlo in locale:

    npx serve public

Il numero WhatsApp si trova in `public/index.html` in due punti: la costante `WHATSAPP` e il link nella sezione contatti.

Per pubblicare su https://cosmoclick.it:

    npx wrangler deploy

La prima volta serve l'accesso a Cloudflare: `npx wrangler login`. Caricare le modifiche su `main` non aggiorna il sito su Cloudflare: va lanciato il comando.

`src/cartelle.js` aggiunge la barra finale agli indirizzi delle demo (`cosmoclick.it/NOME?x=1` → `cosmoclick.it/NOME/?x=1`): le demo sono progetti separati, con le loro route.

Il vecchio sito https://manappi.netlify.app è su Netlify. Per non aggiornarlo, metti `[skip netlify]` nel messaggio del commit.
