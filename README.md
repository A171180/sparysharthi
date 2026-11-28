# Kisan Suraksha AI (ਕਿਸਾਨ ਸੁਰੱਖਿਆ AI)

Punjabi-first, mobile-friendly web app for farmers: voice-guided spray entry, pesticide verification against a structured dataset, spray diary, harvest safety alerts and a dashboard. Punjabi, Hindi and English.

> **DEMO DATA ONLY.** `data/pesticides.demo.json` holds placeholder products ("Demo Pesticide A/B/C") and made-up waiting days. They are **not** real labels or approvals. Do not use this app for real harvest decisions until the dataset is replaced with entries verified against official registered labels.

## Safety rules built into the app
- Pesticide identity is matched on the exact full product name only (never guessed). Safety info appears only after the farmer confirms the product name, active ingredient and formulation match the pack.
- No pesticide approvals, dosage or waiting periods are invented. Dosage is never shown ("read the label").
- A harvest alert is calculated only when an entry has `"verified": true` and an integer `waiting_days` for that pesticide and crop.
- Anything else (unknown pesticide, no data for the crop, unverified entry) shows an explicit "verified information not available" warning.

## Run locally
No build step. Static files only.
```
python3 -m http.server 8000   # then open http://localhost:8000
```
Opening `index.html` directly also works; it falls back to the dataset embedded in the file.

## Project layout
```
index.html                    app (HTML, CSS, JS in one file; has an embedded copy of the demo dataset)
data/pesticides.demo.json     dataset (loaded first when served over http/https)
README.md  .gitignore
```
When you edit the dataset, update the embedded copy in `index.html` (`<script id="dataset">`) too, or always serve over http so the JSON file is used.

## Dataset format
```json
{ "id": "...", "name_en": "...", "phon_pa": "...", "phon_hi": "...", "active_ingredient": "...", "formulation": "...", "identity_verified": true,
  "crops": { "wheat": { "waiting_days": 7, "verified": true } },
  "source": "official label reference" }
```
Crop keys: `wheat`, `rice`, `cotton`, `maize`, `mustard`.

## Voice
Uses the browser Web Speech API (`pa-IN` / `en-IN`). Support for Punjabi varies by browser and phone (Chrome on Android works best); typing and buttons are always available.

## Data storage
The spray diary is saved only in the browser (`localStorage`) on the farmer's device. Nothing is sent to a server.

## GitHub sync
```
git remote add origin https://github.com/<your-user>/kisan-suraksha-ai.git
git branch -M main
git push -u origin main
```
To host free: repo Settings → Pages → deploy from `main` / root.
