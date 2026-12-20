// Copies the address from the big button and fills in who's online.
const IP = 'mc.stimmie.dev';
const subs = document.querySelectorAll('[data-ip-sub]');
let idle = 'Click to copy the address';
const setSubs = (text) => subs.forEach((el) => { el.textContent = text; });

document.querySelectorAll('[data-ip]').forEach((button) => {
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.ip);
      setSubs('Copied. Paste it in Multiplayer');
    } catch {
      setSubs('Copy failed. Type it in yourself');
    }
    setTimeout(() => setSubs(idle), 2500);
  });
});

const online = document.getElementById('online');
const empty = (text) => { online.innerHTML = ''; const p = document.createElement('p'); p.className = 'online-empty'; p.textContent = text; online.append(p); };

fetch('https://api.mcsrvstat.us/3/' + IP)
  .then((r) => r.json())
  .then((s) => {
    if (!s.online) return empty("The server isn't answering right now. Ask in the Discord.");
    const n = s.players?.online ?? 0;
    const names = (s.players?.list ?? []).map((p) => p.name);
    if (n > 0) { idle = n + ' playing now. Click to copy'; setSubs(idle); }
    if (!names.length) return empty(n > 0 ? n + ' playing right now.' : "Nobody's on right now. Be the first one in.");
    online.innerHTML = '';
    for (const name of names) {
      const row = document.createElement('span'); row.className = 'player';
      const head = document.createElement('img');
      head.src = 'https://mc-heads.net/avatar/' + encodeURIComponent(name) + '/64'; head.alt = ''; head.width = head.height = 32;
      head.onerror = () => head.remove();
      row.append(head, name); online.append(row);
    }
  })
  .catch(() => empty("Couldn't check the server from here."));
