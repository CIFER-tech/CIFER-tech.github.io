# CIFER.tech 出品者サイト

Unity Asset Store の出品者プロフィールに載せる Web サイトです。英語と日本語のページが 5 つずつあり、cifer.tech で GitHub Pages から公開する前提です。

## 公開中のページ

| ページ | 英語 | 日本語 |
| --- | --- | --- |
| ホーム | https://cifer.tech/ | https://cifer.tech/ja/ |
| UitkImgui | https://cifer.tech/uitkimgui/ | https://cifer.tech/ja/uitkimgui/ |
| UitkImgui のデモ | https://cifer.tech/uitkimgui/demo/ | (英語と共通) |
| AsyncFileDialog | https://cifer.tech/asyncfiledialog/ | https://cifer.tech/ja/asyncfiledialog/ |
| AsyncFileDialog のデモ | https://cifer.tech/asyncfiledialog/demo/ | (英語と共通) |
| ExtraWindow | https://cifer.tech/extrawindow/ | https://cifer.tech/ja/extrawindow/ |
| サポート | https://cifer.tech/support/ | https://cifer.tech/ja/support/ |

## ファイル

| ファイル | 中身 |
| --- | --- |
| `index.html` / `ja/index.html` | ホーム (英語 / 日本語) |
| `uitkimgui/index.html` / `ja/uitkimgui/index.html` | UitkImgui の紹介 |
| `uitkimgui/demo/` | UitkImgui の Basic サンプルの WebGL デモ (英語と日本語のページから共通でリンク) |
| `uitkimgui/demo.mp4` / `uitkimgui/poster.jpg` | UitkImgui の紹介動画と、再生前の画像 (英語と日本語のページで共通。UitkImgui リポジトリの `AssetStore/video/source/` で作る) |
| `asyncfiledialog/index.html` / `ja/asyncfiledialog/index.html` | AsyncFileDialog の紹介 |
| `asyncfiledialog/demo/` | AsyncFileDialog の Basic サンプルの WebGL デモ (英語と日本語のページから共通でリンク) |
| `extrawindow/index.html` / `ja/extrawindow/index.html` | ExtraWindow の紹介 |
| `extrawindow/demo.mp4` / `extrawindow/poster.jpg` | ExtraWindow の紹介動画と、再生前の画像 (英語と日本語のページで共通) |
| `support/index.html` / `ja/support/index.html` | サポート (問い合わせ先) |
| `404.html` | ページが見つからないとき |
| `assets/style.css` | 見た目 (本文はライト / ダーク対応。上の帯はロゴの背景色 #312A28 で固定) |
| `assets/products.js` | 商品の一覧。ヘッダのリンクとホームの商品カードはここから作る |
| `assets/header.js` | 全ページ共通のヘッダと、ホームの商品カード |
| `assets/demo.js` | WebGL デモのページの共通部分 |
| `assets/favicon.png` / `assets/apple-touch-icon.png` | タブのアイコンとホーム画面のアイコン (ロゴ「アートボード 1」を縮小) |
| `assets/logo.png` | 上の帯のロゴ (透過版「アートボード 3」の余白を切って縮小) |
| `CNAME` | 独自ドメイン `cifer.tech` |
| `.nojekyll` | GitHub Pages に Jekyll の変換をさせない |

## 商品を足すとき

1. `assets/products.js` に 1 件足す。
2. `<slug>/index.html` と `ja/<slug>/index.html` に紹介ページを作る。
3. デモがあれば、`<slug>/demo/Build/` に WebGL の書き出しを置き、`uitkimgui/demo/index.html` をコピーして `<title>` を変える。書き出しのファイル名は `demo.*` にする。

## 問い合わせ先と画面写真

問い合わせ先は support@cifer.tech だけです (サポートページ)。

画面写真を載せるときは `assets/uitkimgui.png` (1280×720 程度) を置き、`uitkimgui/index.html` の最初の `</section>` の後に次を足します。日本語版 `ja/uitkimgui/index.html` では `src` を `../../assets/uitkimgui.png` にします。

```
<figure class="shot"><img src="../assets/uitkimgui.png" alt="UitkImgui debug windows" width="1280" height="720"></figure>
```

## WebGL デモ

`uitkimgui/demo/` は UitkImgui 3.1.1 の .unitypackage を Unity 6000.6.12f1 の一時プロジェクトに import し、Basic サンプルのシーンだけを WebGL で書き出したものです。R3 は入れていません。Personal プランでも起動直後の「Made with Unity」を消せるのが Unity 6 からなので、デモだけを Unity 6 で書き出しています。ページは `assets/demo.js` が組み立てるので、読み込み画面とフッタに Unity のロゴは出ません。書き出しには UitkImgui リポジトリの `tools/Build-WebGLDemo.ps1` を使います。このスクリプトは、隣のフォルダにあるこのリポジトリの `uitkimgui/demo/Build/` を直接入れ替えます。圧縮は Gzip で、Decompression Fallback をオンにしています。GitHub Pages は `.gz` に Content-Encoding を付けないので、展開はブラウザ側の JS に任せます。

`asyncfiledialog/demo/` は AsyncFileDialog リポジトリの `tools/Build-WebGLDemo.ps1` で書き出します。UitkImgui と同じ理由で、Unity 6000.6 で書き出しています。

## ExtraWindow のデモ

ExtraWindow は OS のウィンドウを開くので、WebGL にはできません。代わりに紹介動画を置きます。動画は ExtraWindow リポジトリの `tools/Build-Demo.ps1` と `tools/Record-DemoVideo.ps1` で作ります。デモのアプリは製品の DLL を取り出せるので配りません。

## 手元で見る

このフォルダで次を実行し、ブラウザで http://localhost:8000/ を開きます。

```
python3 -m http.server 8000
```

## 公開の手順

1. **ドメインの確認:** GitHub の CIFER-tech 組織の Settings > Pages で cifer.tech を追加し、表示された TXT レコードを DNS に入れて確認する (乗っ取り防止のため、GitHub はこれを先にすることを勧めています)。
2. **リポジトリ:** CIFER-tech 組織に公開リポジトリ `CIFER-tech.github.io` を作り、このフォルダの中身をリポジトリのルートに置いて `main` に push する。
3. **Pages の設定:** リポジトリの Settings > Pages で、Source を「Deploy from a branch」、ブランチを `main`、フォルダを `/ (root)` にする。Custom domain に `cifer.tech` が入っていなければ入力する。
4. **DNS:** cifer.tech に次のレコードを入れる。ワイルドカード (`*.cifer.tech`) は使わない。
   - A: `185.199.108.153`、`185.199.109.153`、`185.199.110.153`、`185.199.111.153`
   - AAAA (任意): `2606:50c0:8000::153`、`2606:50c0:8001::153`、`2606:50c0:8002::153`、`2606:50c0:8003::153`
   - CNAME: `www` → `cifer-tech.github.io`
5. **HTTPS:** DNS が反映されて証明書ができたら、Settings > Pages の「Enforce HTTPS」をオンにする。

## 気をつけること

- **git-graph のアドレス:** 組織サイトに独自ドメインを当てると、同じ組織の公開中の Pages (git-graph など) も `cifer.tech/git-graph/` で開くようになります。個別のドメインを当てれば変えられます。
- **cifer.tech の今の使い道:** cifer.tech で既に何かを公開しているなら、A レコードを変えるとそちらが見えなくなります。
- **UPM の名前空間:** Asset Store の UPM 登録で求められる DNS の確認は、上の TXT とは別のレコードです。両方入れて構いません。

手順の出典: [Managing a custom domain for your GitHub Pages site](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)、[About custom domains and GitHub Pages](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/about-custom-domains-and-github-pages) (2026-12-05 時点)
