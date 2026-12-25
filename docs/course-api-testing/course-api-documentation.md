# Course API Documentation

## 1. Project Information

- **Project:** L&T Course Management System
- **Module:** Course API
- **Role:** Member 2 – Course API Testing and Verification
- **Prepared by:** Neha Shaji (completed with Member 4 final verification)
- **Base URL:** `http://localhost:3000`
- **Backend:** Node.js and Express

## 2. Overview

The Course API allows creating courses (linked to active instructors), listing and filtering courses, retrieving a single course by ID, and retrieving a course's average review rating.

## 3. API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/courses` | Create a new course |
| GET | `/api/courses` | Retrieve all courses (supports filtering) |
| GET | `/api/courses/:id` | Retrieve a course by ID |
| GET | `/api/courses/:id/rating` | Retrieve average rating and review count for a course |

### Query Parameters for `GET /api/courses`

| Parameter | Type | Description |
|---|---|---|
| `category` | string | Case-insensitive match on course category |
| `instructorId` | string | Exact match on instructor ID |
| `maxFee` | number | Non-negative number; returns courses with `fee <= maxFee` |

---

## 4. Sample Requests and Responses

### 4.1 Create a Course

- **Method:** `POST`
- **Endpoint:** `/api/courses`

**Request Body:**

```json
{
  "instructorId": "I1797429166276",
  "title": "Full Stack Development",
  "category": "Programming",
  "fee": 4000,
  "capacity": 30
}
```

**Success Response (`201 Created`):**

```json
{
  "message": "Course created successfully",
  "course": {
    "courseId": "C1797429305880",
    "instructorId": "I1797429166276",
    "title": "Full Stack Development",
    "category": "Programming",
    "fee": 4000,
    "capacity": 30,
    "status": "active"
  }
}
```

**Event Triggered:** `courseCreated` → logs `New course created: <title>` in the server console.

**Error Responses:**

| Status | Condition | Response Body |
|---|---|---|
| `400 Bad Request` | Missing required field (`instructorId`, `title`, `category`, `fee`, or `capacity`) | `{ "message": "All fields are required" }` |
| `400 Bad Request` | Negative or non-numeric `fee` | `{ "message": "Fee must be nonnegative" }` |
| `400 Bad Request` | Non-integer or `<= 0` `capacity` | `{ "message": "Capacity must be a positive integer" }` |
| `404 Not Found` | Instructor not found or inactive | `{ "message": "Active instructor not found" }` |
| `400 Bad Request` | Duplicate active course title for the same instructor *(added in OBS01 fix)* | `{ "message": "Course already exists for this instructor" }` |

---

### 4.2 Get All Courses (with Optional Filters)

- **Method:** `GET`
- **Endpoint:** `/api/courses`
- **Examples:**
  - `/api/courses`
  - `/api/courses?category=Programming`
  - `/api/courses?instructorId=I1797429166276`
  - `/api/courses?maxFee=5000`
  - `/api/courses?category=Programming&instructorId=I1797429166276&maxFee=5000`

**Success Response (`200 OK`):**

```json
[
  {
    "courseId": "C1797429305880",
    "instructorId": "I1797429166276",
    "title": "Full Stack Development",
    "category": "Programming",
    "fee": 4000,
    "capacity": 30,
    "status": "active"
  }
]
```

**Error Response (`400 Bad Request` – invalid `maxFee`):**

```json
{
  "message": "Invalid maxFee"
}
```

---

### 4.3 Get Course by ID

- **Method:** `GET`
- **Endpoint:** `/api/courses/:id`
- **Example:** `/api/courses/C1797429305880`

**Success Response (`200 OK`):**

```json
{
  "courseId": "C1797429305880",
  "instructorId": "I1797429166276",
  "title": "Full Stack Development",
  "category": "Programming",
  "fee": 4000,
  "capacity": 30,
  "status": "active"
}
```

**Error Response (`404 Not Found`):**

```json
{
  "message": "Course not found"
}
```

---

### 4.4 Get Average Course Rating

- **Method:** `GET`
- **Endpoint:** `/api/courses/:id/rating`
- **Example:** `/api/courses/C1797429305880/rating`

**Success Response (`200 OK`):**

```json
{
  "courseId": "C1797429305880",
  "courseTitle": "Full Stack Development",
  "totalReviews": 1,
  "averageRating": 5
}
```

> If a course has no reviews yet, `totalReviews` is `0` and `averageRating` is `0`.

**Error Response (`404 Not Found`):**

```json
{
  "message": "Course not found"
}
```

---

## 5. Data Storage and Events

- **Data File:** `data/courses.json`
- **Related Data Files:** `data/instructors.json` (instructor verification), `data/reviews.json` (rating calculation)
- **Event Emitted:** `courseCreated` (via `utils/events.js`)
