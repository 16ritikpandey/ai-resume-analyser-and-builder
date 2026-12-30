# AI Resume Analyser frontend

React 19 and TypeScript app built with Vite and Sass. Setup steps are in the [main README](../README.md).

| Command | What it does |
|---|---|
| `npm run dev` | Dev server on http://localhost:5173 |
| `npm run build` | Type check and production build in `dist/` |
| `npm run lint` | ESLint |

## Structure

- `src/features/auth` - login, register, the logged-in user and route protection
- `src/features/interview` - resume upload form and the interview report
- `src/style` - shared styles

Each feature keeps its own pages, hooks and API calls.
