# Enrollment API Documentation

## 1. Project Information

- **Project:** L&T Course Management System
- **Module:** Enrollment API
- **Prepared by:** Nandana Rajeev (completed with Member 4 final verification)
- **Role:** Member 3 – Enrollment API Testing and Business Logic Verification
- **Backend:** Node.js and Express
- **Testing Tool:** Postman
- **Base URL:** `http://localhost:3000`

## 2. Objective

The Enrollment API manages learner enrollment in courses, retrieves enrollment details by learner or course, updates learning progress, enforces capacity and duplicate-enrollment rules, and handles course completion.

## 3. API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/enrollments` | Enroll a learner in a course |
| GET | `/api/enrollments/learner/:learnerId` | Get enrollments by learner ID |
| GET | `/api/enrollments/course/:courseId` | Get enrollments by course ID |
| PATCH | `/api/enrollments/:id/progress` | Update enrollment progress (`0–99`) |
| PATCH | `/api/enrollments/:id/complete` | Complete an active enrollment (`100%`, `completed`) |

---

## 4. Sample Requests and Responses

### 4.1 Create Enrollment

- **Method:** `POST`
- **Endpoint:** `/api/enrollments`

**Request Body:**

```json
{
  "learnerId": "L1797429435045",
  "courseId": "C1797429305880"
}
```

**Success Response (`201 Created`):**

```json
{
  "message": "Enrollment successful",
  "enrollment": {
    "enrollmentId": "E1797429538379",
    "learnerId": "L1797429435045",
    "courseId": "C1797429305880",
    "enrollmentDate": "2026-12-16T13:58:58.379Z",
    "progressPercentage": 0,
    "status": "active"
  }
}
```

**Event Triggered:** `learnerEnrolled` → logs `Learner enrolled: <enrollmentId>` in the server console.

**Error Responses:**

| Status | Condition | Response Body |
|---|---|---|
| `400 Bad Request` | Missing `learnerId` or `courseId` | `{ "message": "Learner ID and Course ID required" }` |
| `404 Not Found` | Learner does not exist or is inactive | `{ "message": "Active learner not found" }` |
| `404 Not Found` | Course does not exist or is inactive | `{ "message": "Active course not found" }` |
| `400 Bad Request` | Active enrollment already exists for this learner and course | `{ "message": "Already enrolled in this course" }` |
| `400 Bad Request` | Active enrollments equal or exceed course capacity | `{ "message": "Course is full" }` |

---

### 4.2 Get Enrollments by Learner ID

- **Method:** `GET`
- **Endpoint:** `/api/enrollments/learner/:learnerId`
- **Example:** `/api/enrollments/learner/L1797429435045`

**Success Response (`200 OK`):**

```json
[
  {
    "enrollmentId": "E1797429538379",
    "learnerId": "L1797429435045",
    "courseId": "C1797429305880",
    "enrollmentDate": "2026-12-16T13:58:58.379Z",
    "progressPercentage": 100,
    "status": "completed"
  }
]
```

> Returns an empty array `[]` with `200 OK` if the learner has no enrollments.

---

### 4.3 Get Enrollments by Course ID

- **Method:** `GET`
- **Endpoint:** `/api/enrollments/course/:courseId`
- **Example:** `/api/enrollments/course/C1797429305880`

**Success Response (`200 OK`):**

```json
[
  {
    "enrollmentId": "E1797429538379",
    "learnerId": "L1797429435045",
    "courseId": "C1797429305880",
    "enrollmentDate": "2026-12-16T13:58:58.379Z",
    "progressPercentage": 100,
    "status": "completed"
  }
]
```

> Returns an empty array `[]` with `200 OK` if no learners are enrolled in the course.

---

### 4.4 Update Enrollment Progress

- **Method:** `PATCH`
- **Endpoint:** `/api/enrollments/:id/progress`
- **Example:** `/api/enrollments/E1797429538379/progress`

**Request Body:**

```json
{
  "progressPercentage": 60
}
```

**Success Response (`200 OK`):**

```json
{
  "message": "Progress updated",
  "enrollment": {
    "enrollmentId": "E1797429538379",
    "learnerId": "L1797429435045",
    "courseId": "C1797429305880",
    "enrollmentDate": "2026-12-16T13:58:58.379Z",
    "progressPercentage": 60,
    "status": "active"
  }
}
```

**Error Responses:**

| Status | Condition | Response Body |
|---|---|---|
| `400 Bad Request` | Missing, non-integer, `< 0`, or `> 100` `progressPercentage` | `{ "message": "Progress must be an integer between 0 and 100" }` |
| `404 Not Found` | Enrollment ID not found | `{ "message": "Enrollment not found" }` |
| `400 Bad Request` | Enrollment status is not `active` | `{ "message": "Enrollment is not active" }` |
| `400 Bad Request` | `progressPercentage` is `100` | `{ "message": "Use the complete endpoint to finish the course" }` |

---

### 4.5 Complete an Enrollment

- **Method:** `PATCH`
- **Endpoint:** `/api/enrollments/:id/complete`
- **Example:** `/api/enrollments/E1797429538379/complete`

**Success Response (`200 OK`):**

```json
{
  "message": "Course completed successfully",
  "enrollment": {
    "enrollmentId": "E1797429538379",
    "learnerId": "L1797429435045",
    "courseId": "C1797429305880",
    "enrollmentDate": "2026-12-16T13:58:58.379Z",
    "progressPercentage": 100,
    "status": "completed"
  }
}
```

**Event Triggered:** `courseCompleted` → logs `Course completed: <enrollmentId>` in the server console.

**Error Responses:**

| Status | Condition | Response Body |
|---|---|---|
| `404 Not Found` | Enrollment ID not found | `{ "message": "Enrollment not found" }` |
| `400 Bad Request` | Enrollment is already completed or inactive | `{ "message": "Enrollment is already completed or inactive" }` |

---

## 5. Business Rules Summary

- Only **active** learners can enroll in **active** courses.
- Duplicate **active** enrollments for the same learner and course are rejected.
- Capacity is checked against **active** enrollments only (`isCourseFull` in `utils/calculations.js`). Once a learner completes a course, that seat becomes available for another learner.
- Progress updates accept integers from `0` to `99`; completing a course must go through `PATCH /api/enrollments/:id/complete`, which sets `progressPercentage` to `100` and `status` to `"completed"`.
- Completed enrollments cannot have progress updated or be completed a second time.

## 6. Data Storage and Events

- **Data File:** `data/enrollments.json`
- **Related Data Files:** `data/learners.json`, `data/courses.json`
- **Events Emitted:** `learnerEnrolled`, `courseCompleted` (via `utils/events.js`)
