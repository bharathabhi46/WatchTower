# WatchTower

WatchTower is a production-ready MERN platform for AI-powered fraud and scam detection. It analyzes scam messages, phishing URLs, and fake job posts, then gives a fraud risk score, threat category, AI explanation, safety suggestions, saved reports, email alerts, and dashboard analytics.

## Tech Stack

- MongoDB Atlas, Mongoose
- Express.js and Node.js
- React with Vite
- Tailwind CSS
- JWT authentication
- OpenAI API
- Chart.js
- Nodemailer

## Project Structure

```text
WatchTower/
  client/          React, Vite, Tailwind, Chart.js
  server/          Express REST API, MongoDB models, JWT auth, OpenAI analysis
  render.yaml      Render backend blueprint
  README.md
```

## Local Setup

1. Install dependencies:

```bash
npm run install:all
```

2. Copy environment files:

```bash
cp server/.env.example server/.env
cp client/.env.example client/.env
```

3. Fill in `server/.env` with MongoDB Atlas, JWT, OpenAI, and SMTP values.

4. Run both apps:

```bash
npm run dev
```

Frontend: `http://localhost:5173`  
Backend: `http://localhost:5000`

## Backend Environment

```env
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
MONGO_URI=mongodb+srv://user:password@cluster.mongodb.net/watchtower
JWT_SECRET=replace-with-a-long-random-secret
JWT_EXPIRES_IN=7d
OPENAI_API_KEY=sk-...
OPENAI_MODEL=gpt-4.1-mini
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=alerts@example.com
SMTP_PASS=app-password
SMTP_FROM="WatchTower Alerts <alerts@example.com>"
ALERT_RISK_THRESHOLD=70
```

## API Overview

| Method | Route | Description |
| --- | --- | --- |
| `POST` | `/api/auth/signup` | Create a user and return JWT |
| `POST` | `/api/auth/login` | Login and return JWT |
| `GET` | `/api/auth/me` | Current user profile |
| `PATCH` | `/api/auth/me` | Update profile |
| `POST` | `/api/scans/analyze` | Analyze message, URL, or job post |
| `GET` | `/api/scans` | Paginated scan history |
| `GET` | `/api/scans/stats` | Dashboard analytics |
| `GET` | `/api/scans/:id` | Scan details |
| `PATCH` | `/api/scans/:id/save` | Save or unsave report |
| `GET` | `/api/reports/saved` | Saved reports |
| `GET` | `/api/reports/:id/download` | Download text report |

## Deployment

### Backend on Render

1. Create a Render Web Service from this repo.
2. Root directory: `server`
3. Build command: `npm install`
4. Start command: `npm start`
5. Add the backend environment variables listed above.

The included `render.yaml` can be used as a Render blueprint.

### Frontend on Vercel

1. Import the repo into Vercel.
2. Set root directory to `client`.
3. Build command: `npm run build`.
4. Output directory: `dist`.
5. Add `VITE_API_URL=https://your-render-service.onrender.com/api`.

### MongoDB Atlas

1. Create a MongoDB Atlas cluster.
2. Add your Render outbound IPs or use controlled network access during setup.
3. Create a database user.
4. Set `MONGO_URI` in Render.

## Git Workflow

Recommended incremental commits:

```bash
git init
git add .
git commit -m "Initial WatchTower MERN scaffold"
git commit -m "Add AI scam analysis API"
git commit -m "Add dashboard analytics UI"
git remote add origin <your-repo-url>
git push -u origin main
```

## Security Notes

- Keep `.env` files out of git.
- Use a long random `JWT_SECRET`.
- Enable SMTP app passwords rather than storing personal account passwords.
- Set strict MongoDB Atlas network rules before production launch.
- Configure the production `CLIENT_URL` for CORS.
