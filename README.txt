J.A.R.V.I.S. Dashboard V3.3.1 — Navigation hotfix

Upload all six website files to the ROOT of the existing GitHub repository:
index.html, brain-core.jpg, manifest.webmanifest, sw.js, icon-192.png, icon-512.png.
Do not upload this ZIP. Do not put files in a subfolder. Commit directly to main.

Hotfix:
- Corrected a JavaScript syntax error that prevented all navigation buttons from responding.
- Assistant tab still starts microphone listening automatically.
- Recognised spoken commands still execute automatically when speech capture ends.
- New service-worker cache name v3.3.1 forces updated files to load.

If microphone permission is requested, allow it. If voice recognition is unavailable, typed commands can be submitted with Enter.
This is tap-to-start listening, not an always-listening wake word.
