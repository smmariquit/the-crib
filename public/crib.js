const live = document.getElementById('copy-status');

function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
  return new Promise((resolve, reject) => {
    const field = document.createElement('textarea');
    field.value = text;
    field.setAttribute('readonly', '');
    field.style.position = 'fixed';
    field.style.opacity = '0';
    document.body.appendChild(field);
    field.select();
    const ok = document.execCommand('copy');
    field.remove();
    ok ? resolve() : reject(new Error('copy failed'));
  });
}

document.querySelectorAll('[data-copy]').forEach((button) => {
  const label = button.innerHTML;
  button.addEventListener('click', async () => {
    try {
      await copyText(button.dataset.copy);
      button.textContent = 'Copied';
      if (live) live.textContent = button.dataset.copy + ' copied';
    } catch {
      button.textContent = 'Copy failed';
      if (live) live.textContent = 'Copy failed. Select the address and copy it yourself.';
    }
    setTimeout(() => { button.innerHTML = label; }, 2000);
  });
});
