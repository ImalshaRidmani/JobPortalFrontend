# 💼 Job Portal Frontend

A modern and responsive Job Portal frontend built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS**. This application consumes the Job Portal ASP.NET Core Web API and provides an intuitive interface for Employers and Job Seekers.

---

## 🚀 Features

### 🌐 Public

* Home page with Hero section
* Job search interface
* Browse available jobs
* Responsive navigation
* Modern and clean UI

### 🔐 Authentication

* User Registration
* User Login
* JWT Authentication
* Protected Routes
* Role-Based Navigation

### 👨‍💼 Employer

* Employer Dashboard
* Create Job Posts
* Manage Job Listings
* Edit & Delete Jobs

### 👨‍💻 Job Seeker

* Browse Jobs
* View Job Details
* Apply for Jobs
* View Applied Jobs

---

## 🛠️ Technologies Used

* React 19
* TypeScript
* Vite
* Tailwind CSS
* React Router DOM
* Axios
* React Hook Form
* Zod
* React Toastify
* React Icons
* JWT Decode

---

## 📁 Project Structure

```text
src/
│
├── api/                # Axios configuration
├── assets/             # Images and static files
├── components/
│   ├── home/           # Hero, SearchBar, Categories, Stats
│   └── jobs/           # JobCard and job components
│
├── context/            # Authentication Context
├── hooks/              # Custom React Hooks
├── layouts/            # Main Layout
├── pages/
│   ├── auth/
│   ├── employer/
│   ├── jobseeker/
│   └── shared/
│
├── routes/             # Application Routing
├── services/           # API Services
├── types/              # TypeScript Interfaces
├── utils/              # Helper Functions
│
├── App.tsx
└── main.tsx
```

---

## 🎨 Current UI

* Responsive Navigation Bar
* Hero Section
* Search Bar
* Job Cards
* Responsive Layout

---

## 🔐 Authentication Flow

1. User registers as an Employer or Job Seeker.
2. User logs in using email and password.
3. Backend validates credentials.
4. JWT token is returned.
5. Token is stored in the browser.
6. Protected API requests include the JWT.
7. Role-based navigation and authorization are applied.

---

## 📡 Backend API

This frontend is designed to work with the Job Portal ASP.NET Core Web API.

Example endpoints:

| Method | Endpoint             | Description                      |
| ------ | -------------------- | -------------------------------- |
| POST   | `/api/auth/register` | Register a new user              |
| POST   | `/api/auth/login`    | User login                       |
| GET    | `/api/jobs`          | Get all jobs                     |
| POST   | `/api/jobs`          | Create a new job (Employer only) |

---

## 🛡️ Employer approval

Employers register with a company email address and verify it before signing in
to complete company details for administrator review. The company record is
created only when an administrator approves the request. Pending employers can
submit or update their application but cannot post jobs. To bootstrap the first administrator, use a trusted SQL Server
connection to promote a verified account:

```sql
UPDATE dbo.Users
SET Role = 'Admin'
WHERE email = 'admin@example.com' AND EmailVerified = 1;
```

Use a dedicated verified admin account and confirm exactly one row was updated.
Sign out and back in to issue a token with the Admin role, then review requests
at `/admin/employer-requests`. After approval, employers can manage their
company profile and publish jobs. Job posts require opening and end dates, and
include a requirements section. Jobs are visible and open for applications
only between their opening and end dates (inclusive).

---

## ⚙️ Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-username/job-portal-frontend.git
```

### 2. Navigate to the project

```bash
cd job-portal-frontend
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure the API URL

Create a `.env` file in the project root:

```env
VITE_API_BASE_URL=https://localhost:7055/api
```

This is the API base URL (not the Swagger UI URL). The backend's HTTPS profile
uses port `7055`; update it if your API runs on a different address.

### 5. Start the development server

```bash
npm run dev
```

The application will be available at:

```text
http://localhost:5173
```

---

## 📸 Screenshots

You can add screenshots here as the project evolves.

* Home Page
* Login Page
* Register Page
* Employer Dashboard
* Job Listings
* Job Details

---

## 📌 Roadmap

* [ ] Connect frontend to backend API
* [ ] Display live job listings
* [ ] Job search and filtering
* [ ] Job application system
* [ ] Employer dashboard
* [ ] Job Seeker dashboard
* [x] User profile management
* [ ] Pagination
* [ ] Resume upload
* [ ] Email notifications
* [ ] Dark mode
* [ ] Deployment

---

## 🎯 Learning Objectives

This project demonstrates:

* React with TypeScript
* Component-Based Architecture
* Responsive UI Design
* Tailwind CSS
* REST API Integration
* JWT Authentication
* Role-Based Access Control
* Clean Project Structure
* Reusable Components
* Modern Frontend Development Practices

---

## 👨‍💻 Author

**Imalsha Ridmani**

---

## ⭐ If you like this project

If you found this project helpful, consider giving it a ⭐ on GitHub.
