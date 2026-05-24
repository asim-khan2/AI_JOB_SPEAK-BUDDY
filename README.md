# AI JobSpeakBuddy

AI JobSpeakBuddy is a full-stack web application designed to help users practice interview questions using voice answers and receive instant, AI-generated feedback.

## Features
- **User Authentication**: Secure JWT-based login and registration.
- **Voice Recording**: Directly record answers in the browser.
- **AI Analysis**: Converts speech to text (Whisper API) and analyzes answers using Google Gemini.
- **Detailed Feedback**: Get scored on fluency, grammar, confidence, clarity, and relevance.
- **Dashboard**: Track your overall progress, average scores, and practice count.

## Tech Stack
- **Frontend**: React (Vite), Tailwind CSS, React Router DOM, Axios
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose)
- **AI Services**: Google Gemini API, OpenAI Whisper API

## Prerequisites
- Node.js (v18 or higher recommended)
- MongoDB (Local or Atlas URI)
- OpenAI API Key (For Whisper Speech-to-Text)
- Google Gemini API Key (For answer evaluation)

## Installation & Setup

### 1. Clone or Download the repository
Navigate into the project directory:
```bash
cd "AI_JOB_SPEAK BUDDY"
```

### 2. Backend Setup
Navigate to the `server` directory:
```bash
cd server
npm install
```

Configure your environment variables in `server/.env` (a template is provided but you MUST replace the keys):
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
OPENAI_API_KEY=your_openai_api_key_here
GEMINI_API_KEY=your_gemini_api_key_here
```

Start the backend server:
```bash
npm run dev
```

### 3. Frontend Setup
Open a new terminal and navigate to the `client` directory:
```bash
cd client
npm install
```

Start the frontend Vite development server:
```bash
npm run dev
```

### 4. Seed Data (Optional)
Currently, questions need to be added manually or via Postman to the `/api/questions` endpoint to populate your database with practice questions.

## Usage
1. Open your browser and go to `http://localhost:3000` (or whatever port Vite assigns).
2. Create an account.
3. Head to the **Practice** page.
4. Allow microphone access.
5. Record your answer to the provided question.
6. Wait for the AI to analyze your audio and provide a detailed scorecard.
7. Track your progress on the **Dashboard**.

## Deployment
- **Frontend**: Can be easily deployed on Vercel or Netlify. (Ensure `api` proxy in `vite.config.js` is replaced with full backend URL in production `axios` base URL).
- **Backend**: Can be deployed on Render, Railway, or Heroku. Set environment variables in the host dashboard.
