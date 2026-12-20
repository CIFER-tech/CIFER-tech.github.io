customElements.define('site-header', class extends HTMLElement {
  connectedCallback() {
    const isJapanese = document.documentElement.lang === 'ja';
    const home = isJapanese ? '/ja/' : '/';
    const page = this.getAttribute('page');
    const links = [
      ['home', isJapanese ? 'ホーム' : 'Home'],
      ...window.ciferProducts.map(({ slug, name }) => [slug, name]),
      ['support', isJapanese ? 'サポート' : 'Support'],
    ];
    const pathOf = (root, name) => !name || name === 'home' ? root : `${root}${name}/`;
    const navLinks = links.map(([name, label]) =>
      `<a href="${pathOf(home, name)}"${name === page ? ' aria-current="page"' : ''}>${label}</a>`);
    const [otherRoot, otherLang, otherLabel] = isJapanese ? ['/', 'en', 'English'] : ['/ja/', 'ja', '日本語'];

    this.innerHTML = `
      <header class="site-header">
        <div class="wrap">
          <a class="brand" href="${home}"><img src="/assets/logo.png" alt="CIFER.tech" width="178" height="28"></a>
          <nav>
            ${navLinks.join('')}
            <a class="lang" href="${pathOf(otherRoot, page)}" hreflang="${otherLang}">${otherLabel}</a>
          </nav>
        </div>
      </header>`;
  }
});

customElements.define('product-list', class extends HTMLElement {
  connectedCallback() {
    const language = document.documentElement.lang === 'ja' ? 'ja' : 'en';
    const [root, details] = language === 'ja' ? ['/ja/', '詳しく'] : ['/', 'Details'];

    this.innerHTML = window.ciferProducts.map(({ slug, name, summary }) => `
      <article class="card">
        <h3><a href="${root}${slug}/">${name}</a></h3>
        <p>${summary[language]}</p>
        <p class="links">
          <a href="${root}${slug}/">${details}</a>
        </p>
      </article>`).join('');
  }
});
