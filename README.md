# Universal AI Bridge

A Gemini-powered assistant that transforms unstructured human input (text, images, PDFs, Word documents, and voice) into structured, honestly-labelled, actionable next steps.

## Chosen Vertical

**Societal Benefit (CivicTech and Public Information)**

Universal AI Bridge helps people understand civic issues, health reports, weather and safety information, and public information in English, Hindi, and Bengali.

## Approach and Logic

1. **Input:** A single interface accepts text, images, PDF, DOCX, audio files, and in-browser voice recordings.
2. **AI Understanding:** Google Gemini analyzes the input and generates structured JSON containing intent, category, severity, location, facts, assumptions, missing information, follow-up questions, and suggested actions.
3. **Verification:** For weather-related requests, the server fetches live information from Open-Meteo and displays its source and timestamp. Other AI-generated information is labelled "Not independently verified".
4. **Action:** Suggested actions remain drafts. When a user confirms an action, the platform records the user's confirmation only. It does not automatically submit complaints to government authorities.
5. **Tracking:** Cases are stored in MongoDB Atlas and displayed through a dashboard and searchable case history.

## How the Solution Works

1. A user enters a problem or uploads a supported file.
2. The backend processes the input and sends relevant information to Gemini.
3. Gemini identifies the issue, extracts important details, and generates structured results.
4. The system highlights missing information and suggests useful next steps.
5. The user reviews the AI-generated result and can confirm an action.
6. The case is stored in the database and becomes available in the dashboard and history.

## Technology Stack

- **AI Model:** Google Gemini (`gemini-3.5-flash-lite`)
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas, Mongoose
- **Frontend:** HTML, CSS, JavaScript
- **Weather Data:** Open-Meteo API
- **Deployment:** Render
- **Version Control:** Git and GitHub

## How to Run Locally

1. Clone the repository:

```bash
git clone https://github.com/vishwajeet236000/universal-ai-bridge.git
cd universal-ai-bridge
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file using `.env.example` and configure the required environment variables:

```env
GEMINI_API_KEY=your_gemini_api_key
MONGO_URI=your_mongodb_connection_string
PORT=3000
```

4. Start the application:

```bash
node --env-file=.env server.js
```

5. Open `http://localhost:3000` in your browser.

6. Run tests:

```bash
npm test
```

## Live Deployment

The application is deployed on Render and uses MongoDB Atlas for persistent case storage.

**Live Application:** https://universal-ai-bridge-oregon.onrender.com

Required deployment environment variables:
- `GEMINI_API_KEY`
- `MONGO_URI`
- `PORT` (if required by the hosting platform)

## Security and Responsible AI

- Gemini API key is stored on the server and is not exposed in frontend code.
- Helmet security middleware and rate limiting are implemented.
- File type and file size restrictions help protect the application.
- User consent is required before processing uploaded content.
- Uploaded content is treated as data to reduce prompt-injection risks.
- AI-generated output is safely handled in the user interface.
- Medical information is not used to diagnose conditions or prescribe treatment.
- Emergency warning signs are highlighted where relevant.
- The platform does not fabricate government integrations or claim that complaints have been officially submitted.

## Accessibility

- Semantic HTML structure.
- Labelled form inputs.
- Visible keyboard focus indicators.
- Live status updates.
- Responsive interface for different screen sizes.
- Light and dark contrast support.
- Plain-language explanations.
- Multilingual AI output in English, Hindi, and Bengali.

## Assumptions and Limitations

- MongoDB Atlas is used for persistent case storage.
- User authentication is not currently implemented.
- No real government or municipal complaint-submission integration is configured.
- Confirming an action records the user's confirmation only; it does not submit the complaint to an authority.
- No traffic or news API integration is currently available.
- Language selection affects AI-generated output, while interface labels are currently in English.
- Gemini-generated information may be inaccurate. Users should review the results before taking action.
- AI-generated information is not independently verified unless an external source is explicitly displayed.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/analyze` | Analyze text and uploaded files |
| GET | `/api/cases` | Retrieve saved cases |
| GET | `/api/stats` | Retrieve dashboard statistics |
| POST | `/api/cases/:id/confirm` | Record user confirmation |

## Project Links

- **GitHub Repository:** https://github.com/vishwajeet236000/universal-ai-bridge
- **Live Application:** https://universal-ai-bridge-oregon.onrender.com

---

**Universal AI Bridge — Making AI-powered public information more accessible, structured, and actionable.**
