# Simple CRUD App

A basic CRUD (Create, Read, Update, Delete) application.

## Description

This project implements basic CRUD operations, allowing users to:
- Create new products
- Read existing products
- Update existing products
- Delete products

## Installation

1. Clone the repository
2. Install dependencies: 
- For Node.js (Express + MongoDB):
    - Install dependencies: `npm install`
    - Dev (optional): `npm install --save-dev nodemon`
    - Suggested package.json scripts:
        ```
        "scripts": {
          "start": "node index.js",
          "dev": "nodemon index.js",
        }
        ```
    - Start (development): `npm run dev`

3. Configuration
-Create a .env file at the project root (do not commit it). Only define the MongoDB connection string:

MONGO_URL=mongodb://127.0.0.1:27017/myappdb
# For MongoDB Atlas:
# MONGO_URL="mongodb+srv://<user>:<password>@cluster0.mongodb.net/dbname?retryWrites=true&w=majority"

Notes:
- Add .env to .gitignore.
- Keep credentials secret (use hosting/Docker/CI secret stores in production).
- To load in Node.js (development): require('dotenv').config(); then use process.env.MONGO_URL
- Ensure your app uses `process.env.MONGO_URI` (commonly via mongoose.connect).

4. Database
- This project uses MongoDB (typically via Mongoose). No SQL migrations required.
- To initialize/seed sample data:
    - If provided: `npm run seed` or `node scripts/seed.js`
- To run a local MongoDB for development:
    - Install and start MongoDB locally, or use Docker:
        `docker run -d -p 27017:27017 --name mongo mongo:6`
- Confirm the app connects successfully by checking logs for a "connected to MongoDB" message.

5. Usage
- Open your browser or API client at `http://localhost:3000` (or the port from `.env`).
- API endpoints (example):
    - GET /items — list items
    - POST /items — create item
    - GET /items/:id — read item
    - PUT /items/:id — update item
    - DELETE /items/:id — delete item


Inspired by: FreeCodeCamp