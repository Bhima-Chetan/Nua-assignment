# Full Stack User Management App

## Prerequisites
- Node.js (v14 or higher)

## Tech Stack
- **Backend**: Node.js, Express, SQLite
- **Frontend**: Vue.js, Vuetify, Axios

## Setup

### Backend
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Initialize the database:
   ```bash
   npm run init-db
   ```
4. Start the server:
   ```bash
   npm start
   ```
   The server runs on `http://localhost:3000`.

### Frontend
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:8080`.

## Quick Start
Double-click `start-app.bat` to start both servers automatically (Windows only).

## Usage
- On first load, if the database is empty, the app will automatically fetch 1000 users from the randomuser.me API.
- View users in a paginated table (25 rows per page).
- Use the search bar to filter users by Name, Email, or City.
- Click the pencil icon to edit a user's details.

## API Endpoints
- `POST /api/users/fetch`
- `GET /api/users`
- `PUT /api/users/:uuid`
