// Rastreamento de GCLID para links de WhatsApp.
// Usa as mesmas chaves do ChatFrancys.js ("gclid" e "gclid_time" no localStorage).

const NOVENTA_DIAS = 90 * 24 * 60 * 60 * 1000;
export const WHATSAPP_FRANCYSTUR = '5554981279781';

export function obterGclid() {
  try {
    // Se o cliente acabou de chegar pelo anúncio, o GCLID ainda está na URL
    const daUrl = new URLSearchParams(window.location.search).get('gclid');
    if (daUrl) {
      localStorage.setItem('gclid', daUrl);
      localStorage.setItem('gclid_time', Date.now().toString());
      return daUrl;
    }
    const gclid = localStorage.getItem('gclid');
    const quando = parseInt(localStorage.getItem('gclid_time') || '0', 10);
    if (!gclid || !quando) return null;
    if (Date.now() - quando > NOVENTA_DIAS) return null;
    return gclid;
  } catch (e) {
    return null;
  }
}

// Protocolo curto (FT-12345): fica na mensagem e o servidor liga ele ao GCLID.
// Se o cliente apagar o [ref:] mas deixar o protocolo (ou nada), a Francys ainda recupera o clique.
const CLIQUE_URL = 'https://srv2059050.hstgr.cloud/painel/clique';

export function protocolo() {
  try {
    let p = sessionStorage.getItem('ft_protocolo');
    if (!p) { p = 'FT-' + String(Math.floor(10000 + Math.random() * 90000)); sessionStorage.setItem('ft_protocolo', p); }
    return p;
  } catch (e) {
    return null;
  }
}

export function registrarClique() {
  try {
    const g = obterGclid();
    const p = protocolo();
    if (!g || !p) return;
    const body = JSON.stringify({ p, g, u: window.location.pathname });
    if (navigator.sendBeacon) navigator.sendBeacon(CLIQUE_URL, new Blob([body], { type: 'text/plain' }));
    else fetch(CLIQUE_URL, { method: 'POST', body, mode: 'no-cors', keepalive: true });
  } catch (e) { /* nunca atrapalha o clique */ }
}

// Qualquer clique em link do WhatsApp registra o clique (protocolo + GCLID + hora)
if (typeof document !== 'undefined') {
  document.addEventListener('click', (e) => {
    const a = e.target && e.target.closest && e.target.closest('a[href*="wa.me"]');
    if (a) registrarClique();
  }, true);
}

export function adicionarRefGclid(mensagem) {
  const gclid = obterGclid();
  if (!gclid) return mensagem;
  const p = protocolo();
  return `${mensagem}${p ? `\nProtocolo: ${p}` : ''}\n[ref:${gclid}]`;
}

export function linkWhatsAppComGclid(mensagem = 'Olá! Tenho interesse nos passeios da FrancysTur.') {
  return `https://wa.me/${WHATSAPP_FRANCYSTUR}?text=${encodeURIComponent(adicionarRefGclid(mensagem))}`;
}
