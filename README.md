# Word Explainer — Static Website (`wordexplainer.app`)

Fast, zero-dependency static site for the **Word Explainer** Chrome extension, hosted on **GitHub Pages** at `https://wordexplainer.app`.

The primary entry route is `https://wordexplainer.app/welcome`, which opens once on fresh extension installation (`INSTALL`), detects whether the extension icon is pinned to Chrome's toolbar, and updates live as soon as the user pins it.

---

## Directory Structure

```text
site/
├── CNAME                   # Custom domain: wordexplainer.app
├── .nojekyll               # Disables Jekyll processing on GitHub Pages
├── index.html              # Redirects / -> /welcome/ (preserves query & hash)
├── 404.html                # Safe fallback redirect to /welcome/
├── assets/
│   ├── icon-32.png         # Favicon
│   ├── icon-128.png        # Word Explainer brand icon
│   ├── analytics.js        # Clean GA4 + Yandex.Metrica hooks
│   ├── welcome.css         # Responsive light/dark styles & toolbar/card visuals
│   └── welcome.js          # Pin-state priority, live polling, manual switcher
└── welcome/
    └── index.html          # Main onboarding page (/welcome)
```

Future utility routes (such as `uninstall/index.html` or `share/index.html`) can be added directly as sibling folders alongside `welcome/`.

---

## DNS & GitHub Pages (Porkbun)

### 1. Push `site/` to a GitHub Pages repository

1. Create a public GitHub repository (for example, `word-explainer-site`).
2. Push the **contents** of this `site/` folder to the repository root on the `main` branch (so `CNAME`, `.nojekyll`, `index.html`, `404.html`, `welcome/`, and `assets/` sit at the repo root).
3. Open **Repository → Settings → Pages**:
   - **Source:** *Deploy from a branch*
   - **Branch:** `main` / `/ (root)` → **Save**
   - **Custom domain:** `wordexplainer.app` → **Save**

### 2. Configure DNS records in Porkbun

Open **Porkbun → Domain Management → `wordexplainer.app` → DNS Records**:

1. **Delete conflicting parking records** created by Porkbun by default (any `ALIAS`, `A`, `AAAA`, or `CNAME` pointing to `pixie.porkbun.com` or Porkbun parking IPs on `@` or `www`).
2. **Add 4 `A` records** for the root domain (`@`, leave *Host* blank in Porkbun) pointing to GitHub Pages IPv4 addresses:
   - `185.199.108.153`
   - `185.199.109.153`
   - `185.199.110.153`
   - `185.199.111.153`
3. *(Optional, recommended)* **Add 4 `AAAA` records** for the root domain (`@`) pointing to GitHub Pages IPv6 addresses:
   - `2606:50c0:8000::153`
   - `2606:50c0:8001::153`
   - `2606:50c0:8002::153`
   - `2606:50c0:8003::153`
4. **Add a `CNAME` record** for `www`:
   - **Type:** `CNAME`
   - **Host:** `www`
   - **Answer:** `<your-github-username>.github.io`

### 3. Enable HTTPS and verify routing

1. Wait for DNS propagation (usually 5–15 minutes) until GitHub Pages shows **DNS check successful** and provisions the Let's Encrypt TLS certificate.
2. In **Settings → Pages**, enable **Enforce HTTPS**.
3. Verify in Chrome (check DevTools Console & Network for zero errors and zero mixed content):
   - `https://wordexplainer.app/welcome` loads cleanly over HTTPS.
   - `http://wordexplainer.app/welcome` redirects to `https://wordexplainer.app/welcome/`.
   - `https://www.wordexplainer.app/` redirects to `https://wordexplainer.app/welcome/`.
   - Unknown paths (e.g. `https://wordexplainer.app/unknown-path`) fall back safely to `/welcome/`.

---

## Configuration After Publishing

### 1. Set `STORE_EXTENSION_ID`

Once **Word Explainer** is published in the Chrome Web Store, open `assets/welcome.js` and paste the 32-character store ID into `STORE_EXTENSION_ID`:

```js
const STORE_EXTENSION_ID = 'your32charlowercaseextensionidhere';
```

Local/unpacked installs automatically pass `?id=<chrome.runtime.id>`, so development and QA work before publishing with no changes.

### 2. Enable Analytics (GA4 / Yandex.Metrica)

Open `assets/analytics.js` and fill in either or both IDs in `DEFAULT_CONFIG`:

```js
const DEFAULT_CONFIG = Object.freeze({
  gaMeasurementId: 'G-XXXXXXXXXX', // Leave '' to disable GA4
  yandexMetricaId: 12345678,       // Leave null to disable Yandex.Metrica
  debug: false,
});
```

Tracked events:
- `welcome_open` — `{ initial_mode: 'pin' | 'usage', source: 'hash' | 'query' | 'fallback', has_extension_id: boolean }`
- `welcome_pin_detected` — `{ from_mode: 'pin', to_mode: 'usage', trigger: 'getPinState' }`
- `welcome_mode_switch` — `{ from_mode, to_mode, trigger: 'manual' }`

---

## Local Verification Checklist (Chrome)

### A. Preview the Welcome Page locally

From the project root:

```powershell
python -m http.server 8080 -d site
```

Open:
- `http://localhost:8080/welcome/` — defaults to `pin` mode (`data-mode="pin"`).
- `http://localhost:8080/welcome/?pinned=1` — starts in `usage` mode (`data-mode="usage"`).
- `http://localhost:8080/welcome/#usage` and `#pin` — manual hash override takes priority over `pinned=1` / `pinned=0`.

### B. Test the Chrome Extension (`chrome://extensions`)

> Note: `externally_connectable` in `manifest.json` allows `https://wordexplainer.app/*`. Live `chrome.runtime.sendMessage` polling activates on `https://wordexplainer.app/welcome` once deployed.

1. Open `chrome://extensions` and enable **Developer mode**.
2. Click **Load unpacked** and select the project root (`word explainer`).
3. Confirm that ~1 second after install, Chrome opens a new tab to:
   `https://wordexplainer.app/welcome?pinned=0&id=<32-char-id>` (or `pinned=1` if already pinned).
4. **Scenario `pinned=0` (unpinned):**
   - Page opens in **Pin** mode (`data-mode="pin"`).
   - Click the Chrome Extensions puzzle icon and pin **Word Explainer**.
   - Within ~1.5 seconds (no page reload), the page automatically switches to **Usage** mode (`data-mode="usage"`) with the **"Pinned to toolbar"** badge.
5. **Scenario `pinned=1` (already pinned):**
   - Keep the extension pinned, remove and re-load unpacked (or open `/welcome?pinned=1&id=<id>`).
   - Page opens directly in **Usage** mode without flashing the Pin screen.
   - Highlight one of the sample words (`idempotency`, `heuristic`, `amortized`) to verify the live floating **Explain** pill works right on the Welcome Page.
6. **Manual switch & clean console:**
   - Click **1. Pin icon** / **2. How to use** in the top-right switcher and confirm mode toggles cleanly and stops auto-polling.
   - Check DevTools Console on the Welcome Page and Service Worker (`chrome://extensions` → **Inspect views: service worker**): confirm zero errors and no `Unchecked runtime.lastError` warnings.
