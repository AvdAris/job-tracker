# Job Tracker App

A full-stack job-application tracker built with Spring Boot (backend) and Vue 3 (frontend).
Supports local development via Docker Compose *and* a production deployment on AWS.


## Live Demo

[https://dunaev3nl6k6w.cloudfront.net/login](https://dunaev3nl6k6w.cloudfront.net/login)

## 🚀 Features

- User registration and login (email + password → JWT based)
- Manage your personal job applications list
- Add, edit, delete, and view job applications easily
- Store application dates and notes
- Fully responsive, clean UI
- Each user’s data is isolated and protected


## 🧰 Tech Stack & Structure

**Frontend (Vue 3)**
- Composition API, Vue Router
- Scoped CSS for component styling
- Located under `/frontend`

**Backend (Spring Boot 3)**
- Spring Security, Spring Data JPA, Hibernate, JWT for stateless authentication
- BCrypt password hashing
- Located under `/app`

**Deployment (production)**:
- AWS Elastic Beanstalk (Spring Boot backend)  
- AWS RDS (PostgreSQL)  
- AWS S3 + CloudFront (serving built frontend assets)

**Local development & testing**:
- Docker & Docker Compose for full-stack environment
- PostgreSQL (main DB), H2 (testing)
- Nginx reverse proxy for serving the frontend 

## 📦 Getting Started (Local Development)

This section describes how to run the application **locally** using Docker Compose.
The production deployment is hosted separately and does not require these steps.

### Prerequisites
- Docker & Docker Compose installed
- No local Java, Node.js, or PostgreSQL setup required — everything runs in Docker

### Run the application locally

```bash
git clone https://github.com/AvdAris/job-tracker.git
cd job-tracker
docker compose up --build
```

Access URL: **https://localhost:3000**

## ✅ Testing

### Run All Tests
```bash
cd app
./mvnw test
```

### Test Setup
- Uses `application-test.properties`
- In-memory **H2 database**
- Schema auto-created & dropped per test run
- `AuthController` tested via **MockMvc**
- `UserService` + `JobApplicationService` tested with **Mockito unit tests**


## 🗃️ Database Schema

### 🧑 User
| Column | Type | Description |
|--------|------|-------------|
| `id` | BIGINT (PK) | Unique user ID |
| `email` | VARCHAR | Unique email address (used for login) |
| `password_hash` | VARCHAR | Encrypted password |
| `user_name` | VARCHAR | Display name |
| `created_at` | TIMESTAMP | Time of account creation |
| `updated_at` | TIMESTAMP | Last update timestamp |

### 💼 JobApplication
| Column | Type | Description |
|--------|------|-------------|
| `id` | BIGINT (PK) | Application ID |
| `company_name` | VARCHAR | Company name |
| `job_title` | VARCHAR | Job title |
| `status` | VARCHAR | Current application status |
| `date_applied` | DATE | Application date |
| `notes` | TEXT | Optional notes |
| `user_id` | BIGINT (FK) | References `User.id` |

> Each job application belongs to exactly one user.  
> Deleting a user cascades and removes all their applications.


## 🔐 Authentication

Authentication is implemented using **stateless JWT (JSON Web Token)** authentication.

### Authentication Flow

1. A user registers or logs in using email and password.
2. Credentials are validated by the backend.
3. On successful authentication, the backend issues a signed JWT.
4. The frontend includes the JWT in the `Authorization` header for all subsequent API requests.
5. Protected endpoints validate the token and authorize access based on the authenticated user.

### Security Notes

- Passwords are securely hashed using **BCrypt**.
- Authentication is **stateless** — no server-side session is stored.
- All protected endpoints require a valid JWT.



## 🚀 Future Improvements

### Frontend
- Replace the basic HTML table with a modern data table component supporting pagination, sorting, and filtering.
- Improve UX around authentication state (e.g. graceful handling of expired tokens).
- Add advanced filtering and search across job applications.

### Backend
- Implement email verification and password reset functionality.
- Add optional OAuth login providers (e.g. Google, GitHub).
- Introduce rate limiting for authentication and public endpoints.
- Allow users to record upcoming interview dates and trigger reminder notifications (email or in-app).

### Testing
- Expand unit and integration test coverage.
- Add Testcontainers for integration testing against PostgreSQL.

### DevOps & Infrastructure
- Add a GitHub Actions CI/CD pipeline to:
  - build and test the backend and frontend
  - deploy the backend to AWS Elastic Beanstalk
  - upload frontend build artifacts to S3 and invalidate CloudFront cache
- Improve environment configuration management and secrets handling for production.




## 👤 Author
**Made by Aristodimos Avdeliodis**  
[GitHub](https://github.com/AvdAris)


## 📄 License
MIT License — see [LICENSE](LICENSE) for details.