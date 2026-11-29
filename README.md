# Kisan Suraksha AI (ਕਿਸਾਨ ਸੁਰੱਖਿਆ AI)

Punjabi-first, mobile-friendly web app for farmers: voice-guided spray entry, pesticide identity verification against a structured dataset, spray diary, harvest safety alerts and a dashboard. Languages: Punjabi, Hindi, English.

> **DEMO DATA – NOT FOR REAL FARMING ADVICE.** `data/pesticides.demo.json` holds placeholder products ("Demo Pesticide A/B/C") with made-up ingredients and waiting days. Replace with entries verified against official registered labels before any real use.

## Run with Docker (one command)
```
docker compose up --build
```
Open **http://localhost:3000**. No API keys, no `.env` file needed.

## Run without Docker
```
python3 -m http.server 3000
```
Open http://localhost:3000 (the app loads `data/pesticides.demo.json`, so it must be served over http, not opened as a file).

## Try the voice demo
Go to the 🎤 tab and tap **▶ Play demo** for a scripted walkthrough (works without a microphone). For real voice input use Chrome or Edge on http://localhost or https, and allow the microphone. Typing and buttons always work.

## Safety rules built in
- Pesticide identity is matched on the **exact full product name** only; nothing is guessed.
- Safety info appears only after the farmer confirms the **product name, active ingredient and formulation** match the pack.
- A harvest alert uses only entries with `"verified": true` and an integer `waiting_days` for that pesticide and crop.
- Missing or unverified information shows an explicit warning. Dosage is never given.

## Project layout
```
index.html                 page shell
css/styles.css             styles (mobile-first, light/dark)
js/art.js                  inline SVG art: farmer, crops, field scene
js/i18n.js                 Punjabi / Hindi / English strings, crop list
js/logic.js                state, storage, identity matching, waiting-period logic
js/app.js                  screens, voice flow, check screen, demo player
data/pesticides.demo.json  demo dataset
tests/smoke.js             node tests/smoke.js  (no browser needed)
Dockerfile, docker-compose.yml, .env.example
```

## Dataset format
```json
{ "id": "...", "name_en": "...", "phon_pa": "...", "phon_hi": "...",
  "active_ingredient": "...", "formulation": "...", "identity_verified": true,
  "crops": { "wheat": { "waiting_days": 7, "verified": true } },
  "source": "official label reference" }
```
Crop keys: `wheat`, `rice`, `cotton`, `maize`, `mustard`. Set `identity_verified` to true only when name, ingredient and formulation are all verified.

## Data and privacy
The spray diary is stored only in the browser (`localStorage`) on the farmer's device. Nothing is sent to a server.

## Services it depends on
Browser Web Speech API for voice (no key). No AI model or paid API is called.
