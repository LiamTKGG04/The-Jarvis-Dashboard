J.A.R.V.I.S. Dashboard — Complete Unified Package v3.1

UPLOAD ALL SIX WEBSITE FILES TO THE ROOT OF YOUR EXISTING GITHUB REPOSITORY.

Files to upload:
- index.html
- brain-core.jpg
- manifest.webmanifest
- sw.js
- icon-192.png
- icon-512.png

Do not upload the ZIP file itself.
Do not place files inside an extra folder. All six files belong directly in the repository root.

GitHub Pages settings:
- Source: Deploy from a branch
- Branch: main
- Folder: / (root)

Update steps on Android:
1. Extract this ZIP in Samsung My Files.
2. Open your existing GitHub repository in Chrome.
3. Choose Add file > Upload files.
4. Select all six files from the extracted folder.
5. Commit directly to main.
6. Wait for Settings > Pages to show that deployment is complete.
7. Open the published JARVIS site and refresh.

The service worker uses a new v3.1 cache name and network-first handling for the page and brain artwork to reduce stale versions.

If the installed shortcut still shows an old version, open the site in Chrome, clear the site's stored data/cache in Chrome site settings, then reopen the site and add it to the home screen again if needed.

Current capabilities:
- Standalone-style dashboard layout and navigation.
- Links to ChatGPT and Alexa.
- Technical-help and day-planning prompt shortcuts.
- Brain artwork with CSS scan/pulse effects.
- Offline cache for the app shell and artwork.

Current limitations:
- The dashboard does not directly control Alexa devices.
- TV and Smart Life light control remains through Alexa.
- No always-listening wake word or live device telemetry is implemented.
