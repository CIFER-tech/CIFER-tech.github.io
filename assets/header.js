customElements.define('site-header', class extends HTMLElement {
  connectedCallback() {
    const isJapanese = document.documentElement.lang === 'ja';
    const home = isJapanese ? '/ja/' : '/';
    const page = this.getAttribute('page');
    const links = [
      ['home', isJapanese ? 'ホーム' : 'Home'],
      ['uitkimgui', 'UitkImgui'],
      ['asyncfiledialog', 'AsyncFileDialog'],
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
