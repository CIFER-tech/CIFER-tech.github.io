document.head.insertAdjacentHTML('beforeend', `
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="icon" href="/assets/favicon.png" type="image/png">
  <link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
  <style>
    html, body { margin: 0; height: 100%; overflow: hidden; background: #1e1e1e; }
    #unity-canvas { display: block; width: 100%; height: 100%; }
    #progress { position: absolute; left: 50%; top: 50%; width: 240px; height: 4px; margin-left: -120px; background: #3a3a3a; }
    #progress-fill { width: 0; height: 100%; background: #c9c3c0; }
    #error { display: none; position: absolute; left: 0; right: 0; top: 0; padding: 12px 16px; color: #ffffff; background: #a33a3a; font: 14px system-ui, sans-serif; }
  </style>`);
document.body.innerHTML = `
  <canvas id="unity-canvas" tabindex="-1"></canvas>
  <div id="progress"><div id="progress-fill"></div></div>
  <div id="error"></div>`;

const loader = document.createElement('script');
loader.src = 'Build/demo.loader.js';
loader.onload = () => {
  const progress = document.querySelector('#progress');
  const progressFill = document.querySelector('#progress-fill');
  createUnityInstance(document.querySelector('#unity-canvas'), {
    dataUrl: 'Build/demo.data.unityweb',
    frameworkUrl: 'Build/demo.framework.js.unityweb',
    codeUrl: 'Build/demo.wasm.unityweb',
    streamingAssetsUrl: 'StreamingAssets',
    companyName: 'CIFER.tech',
    productName: document.title,
    productVersion: '1.0',
  }, value => {
    progressFill.style.width = `${100 * value}%`;
  }).then(() => {
    progress.remove();
  }).catch(message => {
    const error = document.querySelector('#error');
    error.textContent = message;
    error.style.display = 'block';
  });
};
document.body.append(loader);
