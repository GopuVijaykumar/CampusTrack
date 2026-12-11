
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
├── server/
│   ├── models/
│   ├── routes/
│   ├── .env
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

Create a `.env` file inside the server folder:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/campustrack
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend setup

Open another terminal:

```bash
cd client
npm install
npm run dev
```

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

Collection name: `applications`

## Author

Developed as an internship project.
