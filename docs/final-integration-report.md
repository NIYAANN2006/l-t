# Member 4 – Review API, Final Integration & Verification Report

## 1. Project Information

- **Project:** L&T Course Management System
- **Role:** Member 4 – Review API, Integration and Final Verification
- **Backend:** Node.js (`v22.14.0`) + Express (`^5.3.0`)
- **Base URL:** `http://localhost:3000`
- **Postman Collection:** [LnT_Course_Management_API.postman_collection.json](../../postman/LnT_Course_Management_API.postman_collection.json)
- **Test Date:** 2026-12-25

---

## 2. Final Integration Checklist (Items 9–17)

| Item | Component | Status | Verification Notes |
|---|---|---|---|
| 9 | All 5 route files | Verified | `instructorRoutes.js`, `learnerRoutes.js`, `courseRoutes.js`, `enrollmentRoutes.js`, `reviewRoutes.js` |
| 10 | Routes mounted in `server.js` | Verified | `/api/instructors`, `/api/learners`, `/api/courses`, `/api/enrollments`, `/api/reviews` + 404 handler |
| 11 | `utils/storage.js` | Verified | Async `readData` and `writeData` using `fs.promises` |
| 12 | `utils/calculations.js` | Verified | `calculateAverageRating` (0 for empty, rounded to 2 decimals) and `isCourseFull` (counts `active` enrollments only) |
| 13 | `utils/events.js` | Verified | `EventEmitter` with listeners for all 4 events |
| 14 | All 5 JSON data files | Verified | `instructors.json`, `learners.json`, `courses.json`, `enrollments.json`, `reviews.json` all valid JSON and persisted properly |
| 15–16 | End-to-end integration | Verified | Full lifecycle Instructor → Learner → Course → Enrollment → Progress → Complete → Review → Rating verified live |
| 17 | Bug fix (`OBS01` from Member 2) | Fixed | Added duplicate active course check per instructor in `routes/courseRoutes.js` (`400 Bad Request`: `"Course already exists for this instructor"`) |

---

## 3. Event Verification (Items 18–21)

Captured directly from `node server.js` stdout during the live end-to-end verification run:

```text
Server running at http://localhost:3000
New course created: Backend Testing
Learner enrolled: E1798190242959
Course completed: E1798190242959
New review submitted: R1798190243008
Learner enrolled: E1798190243026
Course completed: E1798190243026
New review submitted: R1798190243034
```

| Event | Trigger | Verified |
|---|---|---|
| `courseCreated` | `POST /api/courses` | Passed |
| `learnerEnrolled` | `POST /api/enrollments` | Passed |
| `courseCompleted` | `PATCH /api/enrollments/:id/complete` | Passed |
| `reviewSubmitted` | `POST /api/reviews` | Passed |

---

## 4. Live Automated Test Results (62 / 62 Passed)

All 62 automated HTTP assertions were run against the live Express server (`server.js`). Temporary test records were written to all 5 JSON files to confirm persistence, verified, and then restored to the original sample dataset afterwards.

### 4.1 System & Common Endpoints

| Test ID | Scenario | Method & Endpoint | Expected | Actual | Status |
|---|---|---|---|---|---|
| SYS01 | Server health check | `GET /` | 200 | 200 | Passed |
| SYS02 | Unknown endpoint handler | `GET /api/unknown` | 404 | 404 (`API endpoint not found`) | Passed |

### 4.2 Instructor & Learner APIs

| Test ID | Scenario | Method & Endpoint | Expected | Actual | Status |
|---|---|---|---|---|---|
| INS01 | Get all instructors | `GET /api/instructors` | 200 | 200 | Passed |
| INS02 | Create instructor (missing fields) | `POST /api/instructors` | 400 | 400 (`All fields are required`) | Passed |
| INS03 | Create instructor (valid) | `POST /api/instructors` | 201 | 201 (`Instructor registered`) | Passed |
| INS04 | Duplicate instructor email | `POST /api/instructors` | 400 | 400 (`Instructor already exists`) | Passed |
| LRN01 | Create learner (missing fields) | `POST /api/learners` | 400 | 400 (`All fields are required`) | Passed |
| LRN02 | Create learner 1 (valid) | `POST /api/learners` | 201 | 201 (`Learner registered successfully`) | Passed |
| LRN03 | Create learner 2 (valid) | `POST /api/learners` | 201 | 201 (`Learner registered successfully`) | Passed |
| LRN04 | Duplicate learner email | `POST /api/learners` | 400 | 400 (`Learner already exists`) | Passed |
| LRN05 | Get learner by ID (valid) | `GET /api/learners/:id` | 200 | 200 | Passed |
| LRN06 | Get learner by ID (invalid) | `GET /api/learners/L_INVALID` | 404 | 404 (`Learner not found`) | Passed |

### 4.3 Course API (Including `OBS01` Fix)

| Test ID | Scenario | Method & Endpoint | Expected | Actual | Status |
|---|---|---|---|---|---|
| CRS01 | Get all courses | `GET /api/courses` | 200 | 200 | Passed |
| CRS02 | Create course (missing fields) | `POST /api/courses` | 400 | 400 (`All fields are required`) | Passed |
| CRS03 | Create course (negative fee) | `POST /api/courses` | 400 | 400 (`Fee must be nonnegative`) | Passed |
| CRS04 | Create course (capacity 0) | `POST /api/courses` | 400 | 400 (`Capacity must be a positive integer`) | Passed |
| CRS05 | Create course (invalid instructor) | `POST /api/courses` | 404 | 404 (`Active instructor not found`) | Passed |
| CRS06 | Create course (valid, capacity 1) | `POST /api/courses` | 201 | 201 (`Course created successfully`) | Passed |
| CRS07 | Duplicate active course (`OBS01` fix) | `POST /api/courses` | 400 | 400 (`Course already exists for this instructor`) | Passed |
| CRS08 | Get course by ID (valid) | `GET /api/courses/:id` | 200 | 200 | Passed |
| CRS09 | Get course by ID (invalid) | `GET /api/courses/C_INVALID` | 404 | 404 (`Course not found`) | Passed |
| CRS10 | Filter by category (case-insensitive) | `GET /api/courses?category=testing` | 200 | 200 | Passed |
| CRS11 | Filter by instructorId | `GET /api/courses?instructorId=...` | 200 | 200 | Passed |
| CRS12 | Filter by maxFee | `GET /api/courses?maxFee=3000` | 200 | 200 | Passed |
| CRS13 | Combined filters | `GET /api/courses?category=Testing&instructorId=...&maxFee=3000` | 200 | 200 | Passed |
| CRS14 | Invalid maxFee | `GET /api/courses?maxFee=-10` | 400 | 400 (`Invalid maxFee`) | Passed |
| CRS15 | Get rating (0 reviews) | `GET /api/courses/:id/rating` | 200 | 200 (`totalReviews: 0, averageRating: 0`) | Passed |
| CRS16 | Get rating (invalid course) | `GET /api/courses/C_INVALID/rating` | 404 | 404 (`Course not found`) | Passed |

### 4.4 Enrollment API

| Test ID | Scenario | Method & Endpoint | Expected | Actual | Status |
|---|---|---|---|---|---|
| ENR01 | Missing courseId | `POST /api/enrollments` | 400 | 400 (`Learner ID and Course ID required`) | Passed |
| ENR02 | Missing learnerId | `POST /api/enrollments` | 400 | 400 (`Learner ID and Course ID required`) | Passed |
| ENR03 | Invalid learnerId | `POST /api/enrollments` | 404 | 404 (`Active learner not found`) | Passed |
| ENR04 | Invalid courseId | `POST /api/enrollments` | 404 | 404 (`Active course not found`) | Passed |
| ENR05 | Valid enrollment (learner 1) | `POST /api/enrollments` | 201 | 201 (`Enrollment successful`) | Passed |
| ENR06 | Duplicate active enrollment | `POST /api/enrollments` | 400 | 400 (`Already enrolled in this course`) | Passed |
| ENR07 | Course full rejection | `POST /api/enrollments` | 400 | 400 (`Course is full`) | Passed |
| ENR08 | Get enrollments by learner | `GET /api/enrollments/learner/:learnerId` | 200 | 200 | Passed |
| ENR09 | Get enrollments by course | `GET /api/enrollments/course/:courseId` | 200 | 200 | Passed |
| ENR10 | Progress invalid (`120`) | `PATCH /api/enrollments/:id/progress` | 400 | 400 (`Progress must be an integer between 0 and 100`) | Passed |
| ENR11 | Progress invalid (`-5`) | `PATCH /api/enrollments/:id/progress` | 400 | 400 (`Progress must be an integer between 0 and 100`) | Passed |
| ENR12 | Progress invalid (`50.5`) | `PATCH /api/enrollments/:id/progress` | 400 | 400 (`Progress must be an integer between 0 and 100`) | Passed |
| ENR13 | Progress `100` rejected | `PATCH /api/enrollments/:id/progress` | 400 | 400 (`Use the complete endpoint to finish the course`) | Passed |
| ENR14 | Progress unknown enrollment | `PATCH /api/enrollments/E_INVALID/progress` | 404 | 404 (`Enrollment not found`) | Passed |
| ENR15 | Progress valid (`60`) | `PATCH /api/enrollments/:id/progress` | 200 | 200 (`Progress updated`) | Passed |

### 4.5 Review API & Completion Integration (Member 4 Test Cases `TC39–TC57`)

| Test ID | Scenario | Method & Endpoint | Expected | Actual | Status |
|---|---|---|---|---|---|
| TC39 | Review before completion | `POST /api/reviews` | 400 | 400 (`Complete the course before reviewing`) | Passed |
| TC40 | Complete enrollment 1 | `PATCH /api/enrollments/:id/complete` | 200 | 200 (`Course completed successfully`) | Passed |
| TC41 | Complete already completed | `PATCH /api/enrollments/:id/complete` | 400 | 400 (`Enrollment is already completed or inactive`) | Passed |
| TC42 | Progress on completed enrollment | `PATCH /api/enrollments/:id/progress` | 400 | 400 (`Enrollment is not active`) | Passed |
| TC43 | Review missing fields | `POST /api/reviews` | 400 | 400 (`All fields are required`) | Passed |
| TC44 | Rating below 1 (`0`) | `POST /api/reviews` | 400 | 400 (`Rating must be between 1 and 5`) | Passed |
| TC45 | Rating above 5 (`6`) | `POST /api/reviews` | 400 | 400 (`Rating must be between 1 and 5`) | Passed |
| TC46 | Non-integer rating (`4.5`) | `POST /api/reviews` | 400 | 400 (`Rating must be between 1 and 5`) | Passed |
| TC47 | Review invalid learner ID | `POST /api/reviews` | 404 | 404 (`Active learner not found`) | Passed |
| TC48 | Review invalid course ID | `POST /api/reviews` | 404 | 404 (`Course not found`) | Passed |
| TC49 | Review by non-enrolled learner | `POST /api/reviews` | 400 | 400 (`Complete the course before reviewing`) | Passed |
| TC50 | Valid review (rating `4`) | `POST /api/reviews` | 201 | 201 (`Review submitted successfully`) | Passed |
| TC51 | Duplicate review prevented | `POST /api/reviews` | 400 | 400 (`Review already submitted`) | Passed |
| TC52 | Enroll learner 2 after seat freed | `POST /api/enrollments` | 201 | 201 (`Enrollment successful`) | Passed |
| TC53 | Second valid review (rating `5`) | `POST /api/reviews` | 201 | 201 (`Review submitted successfully`) | Passed |
| TC54 | Get reviews for course | `GET /api/reviews/course/:courseId` | 200 | 200 (2 reviews returned) | Passed |
| TC55 | Avg rating via Course API | `GET /api/courses/:id/rating` | 200 | 200 (`totalReviews: 2, averageRating: 4.5`) | Passed |
| TC56 | Avg rating via Review API | `GET /api/reviews/courses/:id/rating` | 200 | 200 (`totalReviews: 2, averageRating: 4.5`) | Passed |
| TC57 | Review API rating invalid course | `GET /api/reviews/courses/C_INVALID/rating` | 404 | 404 (`Course not found`) | Passed |

### 4.6 JSON Storage Persistence Check

During the live run, record counts matched all successful writes:

| File | Original Records | During Test Run | Restored After Test |
|---|---|---|---|
| `data/instructors.json` | 1 | 2 | 1 |
| `data/learners.json` | 1 | 3 | 1 |
| `data/courses.json` | 1 | 2 | 1 |
| `data/enrollments.json` | 1 | 3 | 1 |
| `data/reviews.json` | 1 | 3 | 1 |

---

## 5. Final Project Demonstration Guide (Items 33–34)

1. Start the server: `node server.js` (confirm `Server running at http://localhost:3000`).
2. Import `postman/LnT_Course_Management_API.postman_collection.json` into Postman.
3. Run folders in order to demonstrate the full lifecycle (collection scripts auto-save created IDs into collection variables):
   - **1. System** → health check & 404 handler.
   - **2. Instructors** → register an instructor, show duplicate rejection, list instructors.
   - **3. Learners** → register a learner, fetch by ID, show 404 for invalid ID.
   - **4. Courses** → create course (`courseCreated` event in terminal), show duplicate rejection (`OBS01` fix), test category/instructor/maxFee filters.
   - **5. Enrollments** → enroll learner (`learnerEnrolled` event), reject duplicate & full course, update progress (`60%`), complete (`courseCompleted` event).
   - **6. Reviews** → show review eligibility enforcement, rating validation, submit review (`reviewSubmitted` event), prevent duplicate review, verify average rating via both `/api/courses/:id/rating` and `/api/reviews/courses/:id/rating`.
4. Open `data/*.json` to show persisted records.

---

## 6. Presentation & Submission Status

- **Presentation Guide:** Slide-by-slide outline and demo walkthrough added in [presentation-guide.md](presentation-guide.md).
- **Excel Tracker:** [testcases.xlsx](../testcases.xlsx) updated with all 57 test cases (`TC01–TC57`), including `OBS01` fix verification (`TC16`) and all Review/Integration tests (`TC39–TC57`).
- **Postman GUI Screenshots (optional):** Existing screenshots cover `TC01–TC38`. For `TC39–TC57`, import [LnT_Course_Management_API.postman_collection.json](../postman/LnT_Course_Management_API.postman_collection.json) into Postman Desktop and capture screenshots of folder **6. Reviews** if required by the grading rubric.
