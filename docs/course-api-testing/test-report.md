# L&T Course Management System – API Testing Report

# Part 1: Course API Testing Report

## Project Information

- **Project:** L&T Course Management System
- **Module:** Course API
- **Role:** API Testing and Verification
- **Tester:** Neha Shaji
- **Testing Tool:** Postman
- **Backend:** Node.js and Express

## 1. Objective

To test the Course APIs and verify that they work correctly, validate input data, return appropriate HTTP status codes and error messages, and integrate correctly with other modules.

## 2. API Test Cases

| Test ID | Test Description | Expected Result | Actual Result | Status |
|---|---|---|---|---|
| TC01 | Get all courses | 200 OK | Successful response | Passed |
| TC02 | Get course by ID | 200 OK | Course returned | Passed |
| TC03 | Create a course | 201 Created | Course created successfully | Passed |
| TC04 | Create course without capacity | 400 Bad Request | All fields are required | Passed |
| TC05 | Create course with negative fee | 400 Bad Request | Fee must be nonnegative | Passed |
| TC06 | Get average course rating | 200 OK | Average rating returned | Passed |
| TC07 | Filter by category | 200 OK | Matching courses returned | Passed |
| TC08 | Filter by instructor ID | 200 OK | Matching courses returned | Passed |
| TC09 | Filter by maximum fee | 200 OK | Matching courses returned | Passed |
| TC10 | Multiple filters together | 200 OK | All filters applied correctly | Passed |
| TC11 | Invalid maximum fee | 400 Bad Request | Invalid maxFee | Passed |
| TC12 | Missing instructor ID | 400 Bad Request | All fields are required | Passed |
| TC13 | Invalid course fee | 400 Bad Request | Fee must be nonnegative | Passed |
| TC14 | Invalid instructor ID | 404 Not Found | Active instructor not found | Passed |
| TC15 | Invalid course ID | 404 Not Found | Course not found | Passed |
| TC16 | Duplicate course handling | Duplicate prevention check | Duplicate validation not found in existing code | Not Implemented |
| TC17 | Verify courseCreated event | Event should be triggered | New course created event displayed in terminal | Passed |
| TC18 | Get all instructors | 200 OK | Instructor details returned | Passed |
| TC19 | Create course with valid instructor | 201 Created | Course created with valid instructor ID | Passed |
| TC20 | Get reviews for a course | 200 OK | Course reviews returned | Passed |
| TC21 | Get course rating through Review API | 200 OK | Average rating returned | Passed |

## 3. Testing Environment

- **API Base URL:** http://localhost:3000
- **Tool:** Postman
- **Operating System:** Windows
- **Backend:** Node.js and Express

## 4. Bugs and Observations

### OBS01 – Duplicate Course Validation

- **API:** POST /api/courses
- **Observation:** Duplicate-course validation was not present in the original Course API implementation.
- **Expected Behaviour:** Duplicate active courses for the same instructor should be rejected with `400 Bad Request`.
- **Resolution (Member 4):** Added case-insensitive duplicate active course check per instructor in `routes/courseRoutes.js` returning `400 Bad Request` (`"Course already exists for this instructor"`). Verified in Member 4 test `CRS07`.
- **Status:** Resolved (fixed during Member 4 integration).
- **Reported to:** Member 4.

## 5. Additional Verification

The following additional checks were completed:

- Verified that created course data is saved in `courses.json`.
- Verified that the `courseCreated` event is triggered and displayed in the terminal.
- Tested integration with the Instructor API using a valid instructor ID.
- Tested integration with the Review API to retrieve course reviews and ratings.

## 6. Conclusion

A total of 21 Course API test cases were documented and tested, covering basic API functionality, filtering, input validation, event handling, and integration with Instructor and Review APIs.

The tested scenarios produced the expected results, except for duplicate-course validation, which is not implemented in the current code.

Postman screenshots, test results, and observations have been documented for review.

---
# Part 2: Enrollment API Testing Report

## Project Information

- **Project:** L&T Course Management System
- **Module:** Enrollment API
- **Role:** Enrollment API Testing and Business Logic Verification
- **Tester:** Nanadana Rajeev
- **Testing Tool:** Postman
- **Backend:** Node.js and Express

## 1. Objective

To test the Enrollment APIs and verify enrollment creation, duplicate prevention, learner and course enrollment retrieval, progress updates, course completion, input validation, capacity checking, and event handling.

## 2. API Test Cases

| Test ID | Test Description | Expected Result | Actual Result | Status |
|---|---|---|---|---|
| TC22 | Create enrollment with valid learner and course IDs | 201 Created | Enrollment created successfully | Passed |
| TC23 | Create duplicate active enrollment | 400 Bad Request | Already enrolled in this course | Passed |
| TC24 | Get enrollments by learner ID | 200 OK | Learner enrollments returned | Passed |
| TC25 | Update enrollment progress to 50% | 200 OK | Progress updated successfully | Passed |
| TC26 | Complete an active enrollment | 200 OK | Enrollment marked completed | Passed |
| TC27 | Verify enrollment events | Events triggered | Learner enrolled and course completed messages displayed in terminal | Passed |
| TC28 | Get enrollments by course ID | 200 OK | Course enrollments returned | Passed |
| TC29 | Create enrollment with invalid learner ID | 404 Not Found | Active learner not found | Passed |
| TC30 | Create enrollment with invalid course ID | 404 Not Found | Active course not found | Passed |
| TC31 | Update progress to invalid value (120%) | 400 Bad Request | Progress must be an integer between 0 and 100 | Passed |
| TC32 | Complete an already completed enrollment | 400 Bad Request | Enrollment is already completed or inactive | Passed |
| TC33 | Verify completed enrollment | 200 OK | Progress 100%, status completed | Passed |
| TC34 | Verify enrollment data storage | Data saved in JSON file | Enrollment data found in enrollments.json | Passed |
| TC35 | Verify enrollment data consistency | Valid learner, course and enrollment references | Enrollment records matched the corresponding learner and course IDs | Passed |
| TC36 | Create enrollment when course capacity is full | 400 Bad Request | Course is full | Passed |
| TC37 | Create enrollment without courseId | 400 Bad Request | Bad Request | Passed |
| TC38 | Create enrollment without learnerId | 400 Bad Request | Bad Request | Passed |

## 3. Testing Environment

- **API Base URL:** http://localhost:3000
- **Tool:** Postman
- **Operating System:** Windows
- **Backend:** Node.js and Express

## 4. Bugs and Observations

### OBS01 – Invalid JSON Request Body

- **Observation:** An initial request returned a 400 Bad Request because extra characters were present in the JSON body.
- **Resolution:** Corrected the JSON request body and resent the request successfully.
- **Status:** Resolved.

## 5. Additional Verification

The following additional checks were completed:

- Verified that enrollment records are stored in `enrollments.json`.
- Verified that progress updates are reflected in the stored enrollment data.
- Verified that completed enrollments have progress set to 100% and status set to completed.
- Verified that duplicate active enrollments are rejected.
- Verified that invalid learner and course IDs are rejected.
- Verified that `learnerEnrolled` and `courseCompleted` events are displayed in the terminal.
- Verified that enrollment is rejected when the course reaches its capacity.
- Verified that missing learnerId and courseId are rejected.
- Verified that enrollment records refer to existing learner and course records.

## 6. Conclusion

A total of 17 Enrollment API test cases (TC22–TC38) were completed.

The tests covered enrollment creation, duplicate prevention, retrieval by learner and course, progress updates, course completion, input validation, JSON data storage, course capacity checking, event handling, and data consistency.

All tested scenarios produced the expected results.

Postman screenshots, test results, and observations have been documented for review.

---
# Part 3: Review API & Final Integration Report (Member 4)

The Review API verification (`TC39–TC57`), full end-to-end automated test matrix (62/62 passed), event logs, `OBS01` resolution details, and demonstration guide are documented in [final-integration-report.md](../final-integration-report.md) and [review-api-documentation.md](../review-api-testing/review-api-documentation.md).