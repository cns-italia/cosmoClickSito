// Gli altri progetti stanno nelle cartelle di cosmoclick.it, ognuno con il suo Worker.
// Le route di Cloudflare non riconoscono "/cartella?x=1" senza barra finale: la richiesta arriva qui.
// Aggiunge la barra e conserva ciò che segue "?" (e "#", che resta nel browser). Tutto il resto lo servono i file.
export default {
  fetch(richiesta, env) {
    const u = new URL(richiesta.url)
    if (u.search && /^\/[a-z0-9-]+$/.test(u.pathname)) {
      u.pathname += '/'
      return Response.redirect(u.href, 307)
    }
    return env.ASSETS.fetch(richiesta)
  },
}
