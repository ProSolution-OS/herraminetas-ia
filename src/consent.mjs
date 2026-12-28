import { adsenseHead } from './adsense.mjs';

/** Inyecta metaetiqueta y script de AdSense en <head> para verificación, Auto Ads y CMP oficial de Google. */
export function consentParts(config) {
  const head = adsenseHead(config);
  return head ? { extraHead: head } : {};
}
