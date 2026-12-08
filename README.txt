J.A.R.V.I.S. Dashboard V3.2 — Free assistant tools

Upload all six website files to the ROOT of the existing GitHub repository:
- index.html
- brain-core.jpg
- manifest.webmanifest
- sw.js
- icon-192.png
- icon-512.png

Do not upload the ZIP itself. Do not put files in a subfolder.
Commit directly to main. Existing GitHub Pages settings remain main / (root).

New free features:
- Assistant page with microphone speech-to-text where supported by the browser.
- Text command fallback.
- Local voice commands: open Alexa, open ChatGPT, show home, show overview, show assistant, show system, what time is it.
- Other captured speech is copied as an instruction and ChatGPT is opened.
- Quick prompts for technical help, daily planning, research and writing.
- Live device-local clock.
- New service-worker cache name v3.2.

Limitations:
- Browser speech recognition support and microphone permission vary by browser/device.
- This does not run an always-listening wake word.
- The dashboard cannot inject a prompt into ChatGPT or automatically start ChatGPT voice mode.
- It does not directly control Alexa devices. TV and Smart Life control remains through Alexa.
- No paid API or new hardware is required.
