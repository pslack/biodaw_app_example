# MediMuse Login Vite Sample

This sample is a minimal external UI shell for developers who only need:

- Keycloak login
- bearer token wiring into the BioDAW SDK
- access to Medimuse backend methods through `HeadlessAPI.MediMuse`

It intentionally does **not** boot the BioDAW Engine.

---

## What it demonstrates

- `check-sso` startup flow
- login / logout buttons
- background token refresh
- `HeadlessAPI.MediMuse.setTokenProvider(...)`
- `createSession()`
- `getPublicFolders()`

The auth pattern is based on the login section of the main BioDAW UI, but reduced to the minimum needed for an external UI shell.

---

## Files

```text
examples/medimuse-login-vite/
  index.html
  package.json
  public/
  scripts/
    sync-sdk-assets.mjs
  src/
    keycloakConfig.js
    main.js
    styles.css
```

---

## Run locally from this repository

Build the SDK first so the local package contains fresh `dist-sdk/` output:

```bash
cd /Users/peterslack/development/MAPLEPOST/BioDAW
npm run build:sdk
```

Then install and run the sample:

```bash
cd /Users/peterslack/development/MAPLEPOST/BioDAW/examples/medimuse-login-vite
npm install
npm run dev
```

Open the Vite URL printed in the terminal.

---

## Build the sample

```bash
cd /Users/peterslack/development/MAPLEPOST/BioDAW/examples/medimuse-login-vite
npm run build
```

---

## GitHub Actions

- **Build** workflow: manually run from Actions tab using **Build** (`workflow_dispatch`).
- **Deploy Pages** workflow: can be manually run and also deploys automatically on pushes to `main`.

---

## GitHub Pages

After the **Deploy Pages** workflow succeeds, the sample app is available at:

`https://<your-github-user-or-org>.github.io/biodaw_app_example/`

---

## Configure Keycloak

Edit `src/keycloakConfig.js` if your Keycloak deployment differs from the current BioDAW login environment.

By default it uses the same values as the main BioDAW login flow.

---

## Using this pattern in another app

In your own Vite app, install:

```bash
npm install https://devpoint.medimuse.io/biodaw-1.0.1.tgz keycloak-js
```

Then copy the logic from `src/main.js`:

- initialize Keycloak
- call `HeadlessAPI.MediMuse.setTokenProvider(...)`
- log the user in
- call Medimuse API methods from your own UI

