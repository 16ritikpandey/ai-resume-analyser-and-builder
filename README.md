# AI Resume Analyser and Builder

Upload a resume, paste a job description, and get an interview report and a tailored resume PDF.

## Features

- Match score from 0 to 100 for the resume against the job description
- Skill gaps, each marked low, medium or high severity
- Likely technical and behavioural questions, with guidance on answering them
- Day-by-day preparation plan
- Tailored resume, downloadable as a PDF
- User accounts with saved reports

## Screenshots

Taken from a local run with sample data.

**Upload form**

![Upload form](docs/screenshots/home.png)

**Interview report with match score and skill gaps**

![Interview report with match score and skill gaps](docs/screenshots/report.png)

**Preparation road map**

![Preparation road map](docs/screenshots/road-map.png)

## Tech stack

- **Frontend:** React 19, TypeScript, Vite, Sass, React Router
- **Backend:** Node.js, Express 5, MongoDB (Mongoose), JWT, Multer
- **AI and PDF:** Google Gemini with Zod response schemas, Puppeteer

## Run locally

```bash
git clone https://github.com/16ritikpandey/ai-resume-analyser-and-builder.git
cd ai-resume-analyser-and-builder/backend
npm install
npm run dev
```

In a second terminal:

```bash
cd ai-resume-analyser-and-builder/frontend
npm install
npm run dev
```

The API runs on port 3000.

Create `backend/.env`:

```env
MONGO_URI=
JWT_SECRET=
GOOGLE_GENAI_API_KEY=
FRONTEND_URL=http://localhost:5173
```

Create `frontend/.env`:

```env
VITE_SERVER_URL=http://localhost:3000
```

## Tests

```bash
cd backend && npm test
cd frontend && npm run lint && npm run build
```

Backend tests run the real Express app against a temporary in-memory MongoDB, so they need no `.env`. GitHub Actions runs the tests, lint, type check and build on every push.
