# Review API Documentation

## 1. Project Information

- **Project:** L&T Course Management System
- **Module:** Review API
- **Role:** Member 4 – Review API, Integration and Final Verification
- **Base URL:** `http://localhost:3000`
- **Backend:** Node.js and Express

## 2. Overview

The Review API allows eligible learners (those with a **completed** enrollment in the course) to submit a single rating (`1–5`) and comment per course, retrieve all reviews for a course, and compute average course ratings.

## 3. API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/reviews` | Submit a review for a completed course |
| GET | `/api/reviews/course/:courseId` | Retrieve all reviews for a course |
| GET | `/api/reviews/courses/:id/rating` | Retrieve average rating and review count for a course |

> Note: Course average rating is also exposed via the Course API at `GET /api/courses/:id/rating`, using the shared `calculateAverageRating` helper in `utils/calculations.js`.

---

## 4. Sample Requests and Responses

### 4.1 Submit a Review

- **Method:** `POST`
- **Endpoint:** `/api/reviews`

**Request Body:**

```json
{
  "learnerId": "L1797429435045",
  "courseId": "C1797429305880",
  "rating": 5,
  "comments": "Excellent course. Very useful."
}
```

**Success Response (`201 Created`):**

```json
{
  "message": "Review submitted successfully",
  "review": {
    "reviewId": "R1797431262469",
    "learnerId": "L1797429435045",
    "courseId": "C1797429305880",
    "rating": 5,
    "comments": "Excellent course. Very useful.",
    "reviewDate": "2026-12-16T14:27:42.469Z"
  }
}
```

**Event Triggered:** `reviewSubmitted` → logs `New review submitted: <reviewId>` in the server console.

**Error Responses:**

| Status | Condition | Response Body |
|---|---|---|
| `400 Bad Request` | Missing `learnerId`, `courseId`, `rating`, or `comments` | `{ "message": "All fields are required" }` |
| `400 Bad Request` | Rating is not an integer between `1` and `5` | `{ "message": "Rating must be between 1 and 5" }` |
| `404 Not Found` | Learner does not exist or is inactive | `{ "message": "Active learner not found" }` |
| `404 Not Found` | Course does not exist | `{ "message": "Course not found" }` |
| `400 Bad Request` | Learner has not completed the course (not enrolled or still `active`) | `{ "message": "Complete the course before reviewing" }` |
| `400 Bad Request` | Learner has already submitted a review for this course | `{ "message": "Review already submitted" }` |

---

### 4.2 Get Reviews for a Course

- **Method:** `GET`
- **Endpoint:** `/api/reviews/course/:courseId`
- **Example:** `/api/reviews/course/C1797429305880`

**Success Response (`200 OK`):**

```json
[
  {
    "reviewId": "R1797431262469",
    "learnerId": "L1797429435045",
    "courseId": "C1797429305880",
    "rating": 5,
    "comments": "Excellent course. Very useful.",
    "reviewDate": "2026-12-16T14:27:42.469Z"
  }
]
```

> Returns an empty array `[]` with `200 OK` if no reviews exist for the course.

---

### 4.3 Get Average Rating for a Course

- **Method:** `GET`
- **Endpoint:** `/api/reviews/courses/:id/rating`
- **Example:** `/api/reviews/courses/C1797429305880/rating`

**Success Response (`200 OK`):**

```json
{
  "courseId": "C1797429305880",
  "courseTitle": "Full Stack Development",
  "totalReviews": 1,
  "averageRating": 5
}
```

**Error Response (`404 Not Found`):**

```json
{
  "message": "Course not found"
}
```

---

## 5. Business Rules Summary

- Only **active** learners who have a **completed** enrollment for a course may submit a review.
- Each learner can submit **at most one review** per course.
- Rating must be an **integer** from `1` to `5`.
- Average rating is rounded to 2 decimal places (`Number((total / reviews.length).toFixed(2))`), returning `0` when there are no reviews.

## 6. Data Storage and Events

- **Data File:** `data/reviews.json`
- **Related Data Files:** `data/learners.json`, `data/courses.json`, `data/enrollments.json`
- **Event Emitted:** `reviewSubmitted` (via `utils/events.js`)
