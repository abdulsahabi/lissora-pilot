# Lissora pilot site: publish on GitHub Pages

This folder is a plain website (no build step). It gives business owners a download button for the Android app and a feedback form.

## 1. Make the Android file (APK)

On your Windows machine, in C:\a:

    npx expo run:android --variant release

The file appears at `android\app\build\outputs\apk\release\app-release.apk`. Rename it to `lissora.apk`.
(This pilot build is signed with a debug key. That is fine for testing. For the Play Store you will make a proper signed build later, and pilot users will need to uninstall the pilot app before installing it.)

## 2. Create two GitHub repositories

- **lissora-app** (PRIVATE): your source code. Never make this public.
- **lissora-pilot** (public): this site. It only holds the files in this folder.

## 3. Put the APK on a Release (not in the repo)

In `lissora-pilot` > Releases > "Draft a new release": tag `v2.0.0`, drag `lissora.apk` into it, publish.
The permanent link is:

    https://github.com/YOUR-USERNAME/lissora-pilot/releases/latest/download/lissora.apk

## 4. Edit `index.html`

Near the bottom, fill in `CONFIG`:

- `apkUrl`: the link above with your real username and repo name
- `version`: the app version
- `formEndpoint`: (best) create a free form at formspree.io, paste its address. Feedback then arrives in your email.
- `whatsapp` or `email`: used only if `formEndpoint` is empty

## 5. Turn on Pages

Upload this folder's files to the root of `lissora-pilot`, then: Settings > Pages > "Deploy from a branch" > `main` / `(root)` > Save.
After about a minute the site is live at `https://YOUR-USERNAME.github.io/lissora-pilot/`.

## 6. Updating the app later

Publish a new Release with a new `lissora.apk` and change `version` in `index.html`. The download link never changes.

## Before you share the link

- Make sure `firestore.rules` is deployed in your Firebase console. The app's Firebase keys are public by design inside any APK, so the rules are what protect the data.
- Use test or pilot accounts only. Do not promise owners their pilot data will carry over to the Play Store version.

## Legal pages (privacy, terms, account deletion)

The site includes three pages you can link from the app and from Google Play:

- `privacy.html`: Privacy Policy
- `terms.html`: Terms of Use
- `delete-account.html`: how to request account and data deletion

Their addresses will be:

    https://YOUR-USERNAME.github.io/lissora-pilot/privacy.html
    https://YOUR-USERNAME.github.io/lissora-pilot/terms.html
    https://YOUR-USERNAME.github.io/lissora-pilot/delete-account.html

The contact email on these pages and in the footer is `inogrworks@gmail.com`. To change it, use VS Code Replace in Files (Ctrl+Shift+H).

Google Play asks for the privacy policy link and for a web link where people can request account deletion (use `delete-account.html`).
Have a lawyer review the pages before the public launch.

## Real app screenshots

The "Screens" section shows drawn previews. To show real screenshots instead, save phone screenshots (PNG, any phone) with these exact names in `assets/screens/`:

    sell.png   stock.png   invoice.png   debts.png   history.png

Each one replaces its drawing automatically. Anything you leave out keeps showing the drawing. No code change needed.
