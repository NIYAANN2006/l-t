# L&T Course Management System – Presentation Guide

## Slide Outline

### 1. Title Slide
- **Project:** L&T Course Management System (Backend REST API)
- **Tech Stack:** Node.js, Express.js (`^5.3.0`), JSON Storage, EventEmitter, Postman
- **Team Roles:** Members 1–4 (Development, Course API Testing, Enrollment API Testing, Review API & Integration)

### 2. Problem Statement & Objectives
- Modular REST backend for managing instructors, learners, courses, enrollments, and reviews.
- Enforce real business rules: active user/course validation, duplicate prevention, capacity limits, progress rules, completion-gated reviews.
- Emit real-time system events and persist data in structured JSON files.

### 3. Architecture & Folder Structure
- `server.js` — Express setup, JSON middleware, route mounting, 404 handler.
- `routes/` — 5 modular route files (`instructorRoutes`, `learnerRoutes`, `courseRoutes`, `enrollmentRoutes`, `reviewRoutes`).
- `utils/` — `storage.js` (async JSON I/O), `calculations.js` (average rating & capacity check), `events.js` (Node.js EventEmitter).
- `data/` — 5 JSON files (`instructors.json`, `learners.json`, `courses.json`, `enrollments.json`, `reviews.json`).

### 4. Key APIs & Business Rules
- **Instructors & Learners:** Registration, duplicate-email prevention, retrieval.
- **Courses:** Create (with duplicate active course check per instructor — `OBS01` fix), get by ID, filter by `category`/`instructorId`/`maxFee`, average rating.
- **Enrollments:** Capacity check (`active` enrollments only), duplicate active enrollment prevention, progress `0–99`, completion sets `100%` & `completed` (freeing the seat).
- **Reviews:** Only learners with a `completed` enrollment can review; integer rating `1–5`; one review per learner per course; average rating rounded to 2 decimals.

### 5. Event Handling (`utils/events.js`)
- `courseCreated` → `New course created: <title>`
- `learnerEnrolled` → `Learner enrolled: <enrollmentId>`
- `courseCompleted` → `Course completed: <enrollmentId>`
- `reviewSubmitted` → `New review submitted: <reviewId>`

### 6. Testing & Verification Results
- **Member 2 (Course API):** `TC01–TC21` documented with Postman screenshots (`OBS01` raised & resolved).
- **Member 3 (Enrollment API):** `TC22–TC38` documented with Postman screenshots.
- **Member 4 (Review API & Final Integration):** `TC39–TC57` + full automated end-to-end suite (**62/62 passed**).
- **Deliverables:** `testcases.xlsx` (`TC01–TC57`), Postman Collection v2.1.0 (`6 folders / 32 requests`), API docs for Course, Enrollment, and Review modules.

### 7. Live Demo Walkthrough (3–5 minutes)
1. Run `node server.js` and hit `GET /`.
2. Import `postman/LnT_Course_Management_API.postman_collection.json` in Postman.
3. Run folders in order: **Instructors → Learners → Courses → Enrollments → Reviews**.
4. Highlight terminal event logs (`courseCreated`, `learnerEnrolled`, `courseCompleted`, `reviewSubmitted`), `OBS01` duplicate course rejection, capacity check, and `GET /api/courses/:id/rating` vs `GET /api/reviews/courses/:id/rating`.
5. Show persisted JSON files under `data/`.

### 8. Future Enhancements
- Replace JSON file storage with MongoDB/PostgreSQL.
- Add JWT authentication and role-based access control.
- Use UUIDs instead of `Date.now()` for IDs and add automated CI tests.
- Build a React/web frontend.
