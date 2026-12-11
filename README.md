
# CampusTrack – Internship Manager

CampusTrack is a MERN stack web application designed to help students manage and track their internship applications in one place.

## Features

- Dashboard with application statistics
- Application status breakdown chart
- Add new internship applications
- Edit existing applications
- Delete applications
- Search by company name or job role
- Filter applications by status
- Track application and interview dates
- Store application notes
- MongoDB database integration
- Responsive user interface

## Technology Stack

### Frontend
- React.js
- Vite
- Axios
- CSS3

### Backend
- Node.js
- Express.js
- Mongoose

### Database
- MongoDB

## Project Structure

```text
CampusTrack/
├── client/
│   └── src/
│       ├── App.jsx
│       ├── App.css
│       └── main.jsx
│   └── .env.example
├── server/
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   └── server.js
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/GopuVijaykumar/CampusTrack.git
cd CampusTrack
```

### 2. Backend setup

```bash
cd server
npm install
```

If you do not already have `server/.env`, copy `server/.env.example` to create it. If it exists, add or update the required variables without replacing your existing values. Set `MONGODB_URI` to your MongoDB connection string and `CLIENT_ORIGIN` to the exact origin serving the frontend. For local development, the values are:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/campustrack
CLIENT_ORIGIN=http://localhost:5173
```

Make sure MongoDB is running and accessible through `MONGODB_URI`. `PORT` is optional and defaults to `5000`.

Start the backend:

```bash
npm run dev
```

### 3. Frontend setup

In a second terminal, create `client/.env` from `client/.env.example` if needed. If `client/.env` already exists, add or update `VITE_API_BASE_URL` without replacing its other values. Set it to the backend origin; for local development, use `http://localhost:5000`.

```bash
cd client
npm install
npm run dev
```

Vite reads `VITE_API_BASE_URL` when it starts or builds the client. The application appends `/api/internships` to this base URL.

Open the application at:

http://localhost:5173

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/internships | Get all applications |
| POST | /api/internships | Add an application |
| PUT | /api/internships/:id | Update an application |
| DELETE | /api/internships/:id | Delete an application |
| GET | /api/health | Check server status |

## Application Statuses

- Applied
- Interview
- Selected
- Rejected

## Database

CampusTrack uses MongoDB to store internship application details.

Database name: `campustrack`

Collection name: `internships`

## Author

Developed as an internship project.

## AI Development Experience

During the development of CampusTrack, I explored AI-assisted software development tools, including the Code0 VS Code extension provided by Frigga Cloud Labs.

I installed the Code0 extension and completed the sign-in process. However, Code0 was not actively used to generate, modify, or debug the project's source code.

The primary development guidance and coding assistance for this project came from ChatGPT. I used this assistance to understand the MERN stack, implement application features, troubleshoot errors, and improve project documentation.

I understand that AI-generated code must be reviewed, tested, and understood before being included in a project.
