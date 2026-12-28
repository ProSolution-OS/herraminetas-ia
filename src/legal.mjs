import { LANGS, LEGAL_IDS, legalPath, t } from './i18n.mjs';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Plantillas genéricas: el titular del sitio debe revisarlas según su país. */
const BODY = {
  es: {
    privacy: (c) => `<p>Última actualización: ${new Date().getFullYear()}. Esta política explica qué datos trata ${esc(c.siteName)} (${esc(c.domain)}) y cómo protege tu privacidad.</p>
<h2>Datos que no recopilamos</h2><p>Todas las calculadoras y utilidades se ejecutan localmente en tu navegador. Los textos, cifras y parámetros que introduces no se envían a nuestros servidores ni se almacenan en bases de datos.</p>
<h2>Cookies y publicidad (Google AdSense)</h2><p>Mostramos anuncios mediante Google AdSense. Google y sus socios publicitarios utilizan cookies (como la cookie de publicidad de Google) para mostrar anuncios basados en tus visitas anteriores a este sitio o a otros sitios web, así como para medir el rendimiento de los anuncios.</p>
<p>Puedes obtener más información sobre cómo Google utiliza los datos en la <a href="https://policies.google.com/technologies/ads" rel="noopener noreferrer" target="_blank">política de privacidad y publicidad de Google</a>.</p>
<h2>Cómo gestionar o rechazar la personalización</h2><p>Puedes inhabilitar la publicidad personalizada visitando la <a href="https://adssettings.google.com" rel="noopener noreferrer" target="_blank">Configuración de anuncios de Google</a>, o gestionando las cookies directamente desde la configuración de tu navegador. Si eliges no recibir anuncios personalizados, seguirás viendo anuncios no personalizados y el sitio funcionará exactamente igual.</p>
<h2>Contacto y responsable</h2><p>El responsable de este sitio web es ${esc(c.siteName)}. Para cualquier consulta sobre privacidad, datos o cumplimiento legal, escribe a <a href="mailto:${esc(c.contactEmail)}">${esc(c.contactEmail)}</a>.</p>`,
    contact: (c) => `<p>Si tienes dudas sobre el funcionamiento de las herramientas de ${esc(c.siteName)}, sugerencias de mejora, correcciones o consultas legales y de privacidad, puedes escribirnos directamente a:</p>
<p><strong>Correo de contacto:</strong> <a href="mailto:${esc(c.contactEmail)}">${esc(c.contactEmail)}</a></p>
<p>Atendemos mensajes en español e inglés e intentamos responder en un plazo de 24 a 72 horas hábiles.</p>`,
    about: (c) => `<p>${esc(c.siteName)} reúne herramientas gratuitas y sencillas para quien trabaja con inteligencia artificial: calculadoras de costos, contadores de tokens y generadores de prompts. Cada herramienta se acompaña de guías y explicaciones claras para que entiendas el resultado y no solo veas un número.</p><p>Nos financiamos con publicidad, lo que nos permite mantener todo gratis y sin registro. Para cualquier consulta puedes escribir a <a href="mailto:${esc(c.contactEmail)}">${esc(c.contactEmail)}</a>.</p>`,
    terms: (c) => `<p>Al usar ${esc(c.siteName)} (${esc(c.domain)}) aceptas estos términos de uso.</p><h2>Uso de las herramientas</h2><p>Los resultados son estimaciones informativas. No garantizamos su exactitud ni nos hacemos responsables de decisiones tomadas a partir de ellos; verifica siempre los precios y límites oficiales de cada proveedor o entidad.</p><h2>Propiedad intelectual</h2><p>El contenido, diseño y guías del sitio son propios de ${esc(c.siteName)} salvo indicación contraria y no pueden reproducirse sin permiso previo.</p><h2>Cambios</h2><p>Podemos modificar estos términos y el contenido del sitio en cualquier momento para mantener la información actualizada.</p>`,
  },
  en: {
    privacy: (c) => `<p>Last updated: ${new Date().getFullYear()}. This policy explains what data ${esc(c.siteName)} (${esc(c.domain)}) handles and how it protects your privacy.</p>
<h2>Data we do not collect</h2><p>All calculators and utilities run locally in your browser. The text, numbers and parameters you enter are never sent to our servers or stored in any database.</p>
<h2>Cookies and advertising (Google AdSense)</h2><p>We display ads through Google AdSense. Google and its advertising partners use cookies to serve ads based on your prior visits to this website or other websites and to measure ad performance.</p>
<p>You can learn more about how Google uses data in <a href="https://policies.google.com/technologies/ads" rel="noopener noreferrer" target="_blank">Google's Advertising Privacy Policy</a>.</p>
<h2>How to manage or opt out of personalisation</h2><p>You may opt out of personalised advertising by visiting <a href="https://adssettings.google.com" rel="noopener noreferrer" target="_blank">Google Ad Settings</a>, or by managing cookies directly in your browser settings. If you opt out, you may still see non-personalised ads and the site works exactly the same.</p>
<h2>Contact</h2><p>This website is operated by ${esc(c.siteName)}. For any privacy or legal inquiry, write to <a href="mailto:${esc(c.contactEmail)}">${esc(c.contactEmail)}</a>.</p>`,
    contact: (c) => `<p>If you have questions about how ${esc(c.siteName)} works, suggestions for new tools, bug reports or privacy inquiries, you can reach us directly at:</p>
<p><strong>Contact email:</strong> <a href="mailto:${esc(c.contactEmail)}">${esc(c.contactEmail)}</a></p>
<p>We handle inquiries in English and Spanish and aim to reply within 1 to 3 business days.</p>`,
    about: (c) => `<p>${esc(c.siteName)} brings together free, simple tools for people working with artificial intelligence: cost calculators, token counters and prompt generators. Each tool comes with clear explanations in English and Spanish so you understand the result and not just a number.</p><p>We are funded by advertising, which lets us keep everything free and without sign-up. You can contact us at <a href="mailto:${esc(c.contactEmail)}">${esc(c.contactEmail)}</a>.</p>`,
    terms: (c) => `<p>By using ${esc(c.siteName)} (${esc(c.domain)}) you accept these terms of use.</p><h2>Use of the tools</h2><p>Results are informational estimates. We do not guarantee their accuracy and are not liable for decisions made from them; always verify each provider's official prices and limits.</p><h2>Ownership</h2><p>Site content, design and guides belong to ${esc(c.siteName)} unless stated otherwise and may not be copied without permission.</p><h2>Changes</h2><p>We may update these terms and site content at any time.</p>`,
  },
};

export function pages(config) {
  return LANGS.flatMap((lang) => LEGAL_IDS.map((id) => ({
    key: 'legal-' + id, lang, path: legalPath(lang, id), title: `${t(lang, id)} | ${config.siteName}`, description: `${t(lang, id)} — ${config.siteName}`,
    body: `<h1>${t(lang, id)}</h1>\n${id === 'about' && config.copy?.[lang]?.about ? `<p>${esc(config.copy[lang].about)}</p>` : BODY[lang][id](config)}`,
  })));
}
