# MERN Job Portal - Backend

A REST API backend for the MERN Job Portal application.

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JavaScript
- REST API

## Features

- Get all jobs
- Add new jobs
- Update existing jobs
- Delete jobs
- MongoDB database integration
- RESTful API endpoints

## Installation & Setup

### 1. Navigate to Backend Folder

```bash
cd project/backend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file and add the environment variables required by your application.

Example:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Use the exact variable names expected by your backend code. Never upload real credentials to GitHub.

### 4. Start Backend Server

Development mode:

```bash
npm run dev
```

Normal mode:

```bash
npm start
```

## API Routes

Base URL:

```text
http://localhost:5000
```

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/jobs` | Get all jobs |
| POST | `/api/jobs` | Add a job |
| PUT | `/api/jobs/:id` | Update a job |
| DELETE | `/api/jobs/:id` | Delete a job |

## Developer

**Mohd Uzair**

GitHub: https://github.com/uzairan0786-alt
