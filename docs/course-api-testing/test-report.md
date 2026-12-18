# Course API Testing Report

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
- **Observation:** Duplicate-course validation is not present in the current Course API implementation.
- **Expected Behaviour:** Duplicate courses should be prevented if duplicate validation is a project requirement.
- **Actual Behaviour:** The current implementation does not check for duplicate course details.
- **Status:** Not Implemented
- **Reported to:** Member 4, if applicable.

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