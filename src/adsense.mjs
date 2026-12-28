/** ID de editor validado ('' si no hay). Formato: pub- y 16 dígitos. */
export function publisherId(config) {
  const id = (config.adsensePublisherId ?? '').trim();
  if (id && !/^pub-\d{16}$/.test(id)) throw new Error(`adsensePublisherId inválido: "${id}" (formato pub-XXXXXXXXXXXXXXXX)`);
  return id;
}

/** Etiqueta <script> oficial de AdSense para <head>. Cadena vacía si no hay ID. */
export function adsenseScriptTag(config) {
  const id = publisherId(config);
  if (!id) return '';
  return `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-${id}" crossorigin="anonymous"></script>`;
}

/** Metaetiqueta de verificación de propiedad. */
export function adsenseMeta(config) {
  const id = publisherId(config);
  return id ? `<meta name="google-adsense-account" content="ca-${id}">` : '';
}

/** Bloque completo de AdSense para <head>: metaetiqueta + script oficial. */
export function adsenseHead(config) {
  const id = publisherId(config);
  return id ? `${adsenseMeta(config)}\n${adsenseScriptTag(config)}` : '';
}

export function adsTxt(config) {
  const id = publisherId(config);
  if (!id) return '# Añade adsensePublisherId en el config del sitio cuando Google apruebe tu cuenta de AdSense.\n';
  return `google.com, ${id}, DIRECT, f08c47fec0942fa0\n`;
}
