/* ==========================================================================
   Escala360 — Utilitários e Layout Compartilhado das Páginas Públicas
   Consome: window.ESCALA360_INSTITUCIONAL (assets/data/institucional.js)
   Sem dependências externas.
   ========================================================================== */
(function (global) {
  'use strict';

  const ICONS = {
    grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    repeat: '<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    file: '<path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><path d="M8 13h8M8 17h5"/>',
    flag: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" x2="4" y1="22" y2="15"/>',
    dashboard: '<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>',
    save: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',
    cloud: '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>',
    drive: '<line x1="22" x2="2" y1="12" y2="12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    check: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>'
  };

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function icon(name, size) {
    const px = Number(size) || 18;
    const d = ICONS[name] || ICONS.file;
    return `<svg width="${px}" height="${px}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  }

  function linkifyText(text) {
    const safe = esc(text);
    return safe
      .replace(/suporte\.escala360@gmail\.com/g, '<a class="e360-link" href="mailto:suporte.escala360@gmail.com">suporte.escala360@gmail.com</a>')
      .replace(/myaccount\.google\.com\/permissions/g, '<a class="e360-link" href="https://myaccount.google.com/permissions" target="_blank" rel="noopener noreferrer">myaccount.google.com/permissions</a>')
      .replace(/Política de Privacidade/g, '<a class="e360-link" href="./privacidade.html">Política de Privacidade</a>');
  }

  function renderHeader(activeId) {
    const data = global.ESCALA360_INSTITUCIONAL;
    const meta = data.APP_META;
    const navLinks = meta.publicNav.map(item =>
      `<a href="${esc(item.href)}"${item.id === activeId ? ' aria-current="page"' : ''}>${esc(item.label)}</a>`
    ).join('');
    const drawerLinks = meta.footerLinks.map(item =>
      `<a href="${esc(item.href)}"${item.id === activeId ? ' aria-current="page"' : ''}>${esc(item.label)}</a>`
    ).join('') + '<a href="./index.html">Abrir aplicativo</a>';

    return `
      <a href="#main-content" class="e360-skip-link">Pular para o conteúdo</a>
      <header class="e360-pub-header">
        <div class="e360-pub-header-inner">
          <a href="./apresentacao.html" class="e360-brand">Escala<em>360</em></a>
          <nav class="e360-pub-nav" aria-label="Navegação institucional">
            ${navLinks}
          </nav>
          <div class="e360-pub-header-actions">
            <a href="./index.html" class="e360-btn e360-btn-accent e360-btn-sm e360-hide-mobile">Abrir aplicativo</a>
            <button type="button" class="e360-nav-toggle" id="e360-drawer-btn" aria-expanded="false" aria-controls="e360-pub-drawer" aria-label="Abrir menu de navegação">
              ${icon('menu', 20)}
            </button>
          </div>
        </div>
        <nav id="e360-pub-drawer" class="e360-pub-drawer" aria-label="Menu mobile">
          ${drawerLinks}
        </nav>
      </header>
    `;
  }

  function renderFooter() {
    const data = global.ESCALA360_INSTITUCIONAL;
    const meta = data.APP_META;
    const links = meta.footerLinks.map(item =>
      `<a href="${esc(item.href)}">${esc(item.label)}</a>`
    ).join('');
    return `
      <footer class="e360-pub-footer">
        <div class="e360-pub-footer-inner">
          <span>${esc(meta.name)} · Versão ${esc(meta.version)} · ${esc(meta.tagline)}</span>
          <div class="e360-pub-footer-links">
            ${links}
            <a href="./index.html">Aplicativo</a>
          </div>
        </div>
      </footer>
    `;
  }

  function mountShell(activeId) {
    const headerHost = document.getElementById('e360-header');
    const footerHost = document.getElementById('e360-footer');
    if (headerHost) headerHost.outerHTML = renderHeader(activeId);
    if (footerHost) footerHost.outerHTML = renderFooter();

    const btn = document.getElementById('e360-drawer-btn');
    const drawer = document.getElementById('e360-pub-drawer');
    if (btn && drawer) {
      btn.addEventListener('click', () => {
        const open = drawer.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', String(open));
      });
      drawer.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
        drawer.classList.remove('is-open');
        btn.setAttribute('aria-expanded', 'false');
      }));
    }
  }

  function renderLegalDoc(containerEl, title, docObj) {
    if (!containerEl || !docObj) return;
    const meta = global.ESCALA360_INSTITUCIONAL.APP_META;
    const summaryBlock = docObj.summary
      ? `<div class="e360-alert e360-alert-info e360-alert-legal" style="margin:var(--space-4) 0"><div class="e360-alert-content">${esc(docObj.summary)}</div></div>`
      : '';
    const highlightBlock = docObj.highlight
      ? `<div class="e360-alert e360-alert-warning e360-alert-legal" style="margin:var(--space-4) 0"><div class="e360-alert-content">${esc(docObj.highlight)}</div></div>`
      : '';
    const reviewBlock = docObj.legalReviewNote
      ? `<div class="e360-alert e360-alert-legal" style="margin:var(--space-5) 0 0"><div class="e360-alert-content"><strong>Nota de revisão</strong>${esc(docObj.legalReviewNote)}</div></div>`
      : '';

    const body = docObj.sections.map(sec => {
      const ps = (sec.paragraphs || []).map(p => `<p>${linkifyText(p)}</p>`).join('');
      const ul = (sec.bullets && sec.bullets.length)
        ? `<ul>${sec.bullets.map(b => `<li>${linkifyText(b)}</li>`).join('')}</ul>`
        : '';
      return `<section><h2>${esc(sec.title)}</h2>${ps}${ul}</section>`;
    }).join('');

    containerEl.innerHTML = `
      <h1>${esc(title)}</h1>
      <div class="e360-doc-meta" role="list" aria-label="Informações do documento">
        <div class="e360-doc-meta-item" role="listitem"><span>Última atualização</span><strong>${esc(docObj.updatedAt)}</strong></div>
        <div class="e360-doc-meta-item" role="listitem"><span>Aplicativo</span><strong>${esc(meta.name)}</strong></div>
        <div class="e360-doc-meta-item" role="listitem"><span>Versão</span><strong>${esc(meta.version)}</strong></div>
      </div>
      <p class="e360-doc-intro">${esc(docObj.intro)}</p>
      ${summaryBlock}
      ${highlightBlock}
      ${body}
      ${reviewBlock}
    `;
  }

  global.ESCALA360_UI = Object.freeze({
    esc,
    icon,
    linkifyText,
    mountShell,
    renderLegalDoc
  });
})(window);
