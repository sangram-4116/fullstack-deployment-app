# Full-Stack Cloud Task Tracker (Production Deployment)

A full-stack web application built with **Node.js**, **Express**, **MongoDB Atlas**, and **Vanilla JavaScript**, configured for automated cloud deployment on **Render**.

## Live Application
- **Live URL:** `https://onrender.com`
- **Health Check Endpoint:** `https://onrender.com`

## Tech Stack
- **Frontend:** HTML5, CSS3, Vanilla JS (`Fetch API`)
- **Backend:** Node.js, Express.js, CORS, Dotenv
- **Database:** MongoDB Atlas (Mongoose ODM)
- **Cloud Hosting:** Render Web Services

## Project Structure
- `client/` — Frontend UI (`index.html`, `styles.css`, `app.js`)
- `server/` — Express API & MongoDB integration (`server.js`, `package.json`)
- `docs/screenshots/` — Live app & hosting dashboard screenshots
- `docs/deployment-guide.md` — Step-by-step cloud deployment guide
- `.env.example` — Environment variable template

## Local Setup Instructions
1. Clone the repository:
   `git clone https://github.com`
2. Copy `.env.example` to `server/.env` and add your MongoDB URI.
3. Install dependencies and start the server:
   `cd server && npm install && npm start`
4. Open `http://localhost:5000` in your browser.
