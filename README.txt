J.A.R.V.I.S. Dashboard V3.3 — Automatic voice listening

Upload all six website files to the ROOT of the existing GitHub repository:
index.html, brain-core.jpg, manifest.webmanifest, sw.js, icon-192.png, icon-512.png.
Do not upload this ZIP. Do not put files in a subfolder. Commit directly to main.

Changes:
- Selecting the Assistant tab automatically starts browser speech recognition.
- After the user finishes speaking, the recognised command is automatically executed; no RUN COMMAND tap is needed.
- The microphone button remains available for retry/stop.
- Typed commands can be submitted with Enter.
- New service-worker cache name v3.3 forces an update.

Notes:
- Chrome/browser may ask for microphone permission the first time.
- Browser speech recognition support varies. If unavailable, use typed commands.
- This is tap-to-start listening, not an always-listening wake word.
- ChatGPT is still used for complex AI reasoning; Alexa handles smart-home controls.
