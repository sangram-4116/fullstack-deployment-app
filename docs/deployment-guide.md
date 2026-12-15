# Production Deployment Guide (Render + MongoDB Atlas)

## 1. Architecture Overview
- **Frontend:** Responsive HTML5, CSS3, and Vanilla JavaScript client (`client/`).
- **Backend:** Node.js & Express REST API (`server/`), serving both `/api/*` endpoints and static client assets.
- **Database:** MongoDB Atlas (Cloud M0 Free Tier).
- **Hosting Platform:** Render Web Service.

## 2. Database Setup & Migration (MongoDB Atlas)
1. Sign in to [MongoDB Atlas](https://mongodb.com) and create a free **M0 Cluster**.
2. Under **Database Access**, create a database user with read/write permissions.
3. Under **Network Access**, add `0.0.0.0/0` to allow inbound connections from the Render cloud server.
4. Click **Connect -> Drivers** and copy the connection string:
   `mongodb+srv://<username>:<password>@cluster0.mongodb.net/production_db?retryWrites=true&w=majority`
5. Initial schema (`Item` collection with `title`, `category`, `completed`, and `createdAt`) is automatically provisioned via Mongoose upon first write operation.

## 3. Cloud Hosting Configuration (Render)
1. Push the repository to GitHub.
2. Log in to [Render](https://render.com) and select **New + -> Web Service**.
3. Connect the `fullstack-deployment-app` GitHub repository and configure:
   - **Root Directory:** `server`
   - **Environment:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
4. Add the following **Environment Variables** in the Render dashboard:
   - `NODE_ENV` = `production`
   - `PORT` = `10000`
   - `MONGODB_URI` = `<Your MongoDB Atlas Connection String>`
   - `CORS_ORIGIN` = `https://<your-app-name>.onrender.com`
5. Click **Create Web Service** and wait for the live build to succeed.

## 4. End-to-End Verification Checklist
- [x] Verify `GET /api/health` returns `200 OK` and `MongoDB Atlas Connected`.
- [x] Create, toggle, and delete tasks from the live frontend URL.
- [x] Reload the browser to confirm data persists in MongoDB Atlas.
