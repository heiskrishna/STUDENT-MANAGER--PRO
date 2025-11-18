# Student Management System (Full-Stack)

This is a full-stack Student Management System built with Java Spring Boot (backend), React (frontend), and MySQL (database).
It includes CRUD operations, search, and a simple responsive UI. Ready to run locally.

## Prerequisites
- Java 17+ and Maven
- Node.js 16+ and npm
- MySQL server

## Quick start
1. Create database:
```sql
CREATE DATABASE studentdb;
```

2. Backend
```bash
cd backend
# update src/main/resources/application.properties with your DB username/password
mvn clean package
mvn spring-boot:run
```
Backend will run on http://localhost:8080

3. Frontend
```bash
cd frontend
npm install
npm start
```
Frontend will run on http://localhost:3000

## API Endpoints
- `GET /api/students` — list all students
- `GET /api/students/{id}` — get by id
- `POST /api/students` — create
- `PUT /api/students/{id}` — update
- `DELETE /api/students/{id}` — delete
- `GET /api/students/search?q=NAME` — search by name

## Notes
- application.properties is .gitignored for security — set your DB credentials there.
- For production, consider Dockerizing and adding authentication/validation/tests.
