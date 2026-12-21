// Run after Archify finalize to adapt the generated single-diagram viewer to the portal.
import { readFileSync, writeFileSync } from "node:fs";

const page = new URL("../public/archify-hub/customer-session.html", import.meta.url);
let html = readFileSync(page, "utf8")
  .replaceAll("\r\n", "\n")
  .replace(/[ \t]+$/gm, "");

function adapt(original, replacement) {
  if (html.includes(replacement)) return;
  if (html.split(original).length !== 2) throw new Error("Unexpected Archify viewer template");
  html = html.replace(original, () => replacement);
}

adapt(
  "document.documentElement.dataset.hosted='explainer';",
  `document.documentElement.dataset.hosted='explainer';
      document.documentElement.dataset.readingLinkTemplate=\${JSON.stringify(location.href.split('#')[0]+'#view={state}').replaceAll('<','\\\\u003c')};`,
);

adapt(
  "const lit = on => spotlight(previewOf(term.dataset.diagram),on ? [term.dataset.node] : []);",
  "const lit = on => { if (!walking) spotlight(previewOf(term.dataset.diagram),on ? [term.dataset.node] : []); };",
);

const bind =
  "all('[data-open-diagram]').forEach(button=>button.addEventListener('click',()=>openViewer(button.dataset.openDiagram,'',button)));";
adapt(
  bind,
  `${bind}
  function restoreCustomerDiagram() {
    const raw = location.hash.slice(1);
    let hash = raw;
    if (raw.startsWith('view=')) {
      try { hash = decodeURIComponent(raw.slice(5)); } catch { return; }
    }
    const trigger = document.querySelector('[data-open-diagram="profile-flow"]');
    if (trigger && hash && validHash(diagrams['profile-flow'], hash)) {
      openViewer('profile-flow', hash, trigger);
    }
  }
  window.addEventListener('hashchange', restoreCustomerDiagram);
  window.addEventListener('load', restoreCustomerDiagram, {once:true});`,
);
writeFileSync(page, html);
