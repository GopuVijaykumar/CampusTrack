
# CampusTrack – Campus Internship & Placement Tracker

CampusTrack is a MERN stack web application designed to help students manage and track their internship and placement applications in one place.

## Features

- Dashboard with application statistics.
- Add new internship applications.
- View all internship applications.
- Edit existing application details.
- Delete internship applications.
- Search applications by company name or job role.
- Filter applications by status.
- Track application dates and interview dates.
- Add notes for each application.
- Store application data in MongoDB.

## Technologies Used

### Frontend
- React.js
- Vite
- Axios
- HTML
- CSS
- JavaScript

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- REST API

## Project Structure

CampusTrack/
- client/ – React frontend
- server/ – Express backend
- server/models/ – MongoDB schemas
- server/routes/ – API routes
- README.md – Project documentation
- .gitignore – Git ignored files

## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd CampusTrack
```

### 2. Backend Setup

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

### 3. Frontend Setup

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the application at:

http://localhost:5173/

## Database

Database: MongoDB

Database Name: campustrack

Collection: internships

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/internships | Get all applications |
| POST | /api/internships | Add an application |
| PUT | /api/internships/:id | Update an application |
| DELETE | /api/internships/:id | Delete an application |
| GET | /api/health | Check backend status |

## Application Status

- Applied
- Interview
- Selected
- Rejected

## Testing

The following operations were tested:

- Backend health check.
- Adding internship applications.
- Retrieving internship applications.
- Updating application details.
- Deleting applications.
- Searching by company and role.
- Filtering by application status.
- Dashboard statistics.

## Future Enhancements

- Student authentication and login.
- Email notifications for interview dates.
- Placement analytics and reports.
- Resume management.
- Deployment to a cloud platform.

## Author

Developed as a MERN Stack internship project.

**Project Name:** CampusTrack  
**Category:** Full Stack Web Development
