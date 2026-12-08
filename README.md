# Universal AI Bridge

A Gemini-powered assistant that turns messy human input (text, photos, PDFs, Word files, voice) into structured, honestly-labelled, actionable next steps.

## Chosen vertical
Societal benefit: civic issues, health-report explanation, weather/safety guidance, and public-information checking, in English, Hindi and Bengali.

## Approach and logic
1. **Input:** one form accepts text, images, PDF, DOCX, audio, and in-browser voice recording.
2. **Understanding:** Gemini returns schema-enforced JSON (intent, category, severity, location, facts, assumptions, missing information, follow-up questions, draft actions).
3. **Verification:** if the request involves weather, the server fetches live data from Open-Meteo and shows source and timestamp. Everything else is labelled "Not independently verified".
4. **Action:** actions are drafts. "Confirm action" records the user's confirmation only. Nothing is submitted to any authority.
5. **Tracking:** cases are saved and shown on a dashboard and a searchable history.

## How to run
```
cp .env.example .env      # add GEMINI_API_KEY
npm install
node --env-file=.env server.js    # http://localhost:3000
npm test
```
Deploy: `gcloud run deploy universal-ai-bridge --source . --region asia-south1 --allow-unauthenticated --set-env-vars GEMINI_API_KEY=...`

## Security and responsible AI
API key only on the server; helmet; rate limit (20 req/min); file type and size limits (10 MB, 5 files); consent required; uploaded content treated as data (prompt-injection guard); output escaped in the UI; medical output never diagnoses or prescribes and flags emergency signs; no fabricated submissions or integrations.

## Accessibility
Semantic HTML, labelled inputs, visible keyboard focus, live status region, light/dark contrast support, responsive layout, plain language, multilingual output.

## Assumptions and limits
- Storage is a local JSON file (data resets on Cloud Run restarts). MongoDB is the production path.
- No authentication yet; no real government/complaint integration; no traffic or news API.
- Language choice affects AI output; the interface labels are English.
- Gemini output can be wrong, so users must review it before acting.

## API
`POST /api/analyze` (multipart: text, language, consent, files) · `GET /api/cases` · `GET /api/stats` · `POST /api/cases/:id/confirm`
