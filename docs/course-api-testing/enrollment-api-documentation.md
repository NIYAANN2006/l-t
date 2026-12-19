# Enrollment API Documentation

## 1. Project Information

- **Project:** L&T Course Management System
- **Module:** Enrollment API
- **Prepared by:** Nanadana Rajeev
- **Role:** Member 3 – Enrollment API Testing and Business Logic Verification
- **Backend:** Node.js and Express
- **Testing Tool:** Postman

## 2. Objective

The Enrollment API manages learner enrollment in courses, retrieves enrollment details, updates learning progress and completes courses.

**Base URL:** `http://localhost:3000`

## 3. API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/enrollments` | Enroll a learner in a course |
| GET | `/api/enrollments/learner/:learnerId` | Get enrollments by learner ID |
| GET | `/api/enrollments/course/:courseId` | Get enrollments by course ID |
| PATCH | `/api/enrollments/:id/progress` | Update enrollment progress |
| PATCH | `/api/enrollments/:id/complete` | Complete an enrollment |

## 4. Sample Requests and Responses

### 4.1 Create Enrollment

**Method:** POST

**Endpoint:** `/api/enrollments`

**Request Body:**

```json
{
  "learnerId": "L1797429435045",
  "courseId": "C1797429305880"
}
```

**Successful