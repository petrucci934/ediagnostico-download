(() => {
  "use strict";
  const link = "https://github.com/petrucci934/ediagnostico-download/releases/latest/download/E-Diagnostico.apk";
  const button = document.getElementById('copy');
  const status = document.getElementById('copystatus');
  button.addEventListener('click', async () => {
    try {
      if (!navigator.clipboard || !navigator.clipboard.writeText) throw Error('Clipboard unavailable');
      await navigator.clipboard.writeText(link);
      status.textContent = 'Link copiado! Você já pode compartilhar.';
    } catch {
      status.textContent = 'Copie o endereço pelo link abaixo:';
      const field = document.createElement('textarea');
      field.value = link;
      field.setAttribute('readonly', '');
      field.setAttribute('aria-label', 'Link de download para copiar');
      field.style.cssText='display:block;width:100%;margin-top:8px;padding:8px;font:inherit;font-size:13px;min-height:84px;background:#081421;color:#f5faf6;border:1px solid #426070;border-radius:4px;';
      status.append(field);
      field.focus();
      field.select();
    }
  });
})();
