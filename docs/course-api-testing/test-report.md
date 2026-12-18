# Course API Testing Report

## Project Information

- Project: L&T Course Management System
- Module: Course API
- Role: API Testing and Verification
- Tester: Neha Shaji
- Testing Tool: Postman
- Backend: Node.js and Express

## 1. Objective

To test the Course APIs and verify that they work correctly, validate input data, and return appropriate HTTP status codes and error messages.

## 2. API Test Cases

| Test ID | Test Description | Expected Result | Actual Result | Status |
|---|---|---|---|---|
| TC01 | Get all courses | 200 OK | Successful response | Passed – status verification required |
| TC02 | Get course by ID | 200 OK | Course returned | Passed |
| TC03 | Create a course | 201 Created | Course created successfully | Passed – status verification required |
| TC04 | Create course without capacity | 400 Bad Request | All fields are required | Passed – status verification required |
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
| TC16 | Duplicate course handling | Duplicate prevention check | Duplicate courses accepted; no duplicate validation found | Not Implemented |

## 3. Testing Environment

- API Base URL: http://localhost:3000
- Tool: Postman
- Operating System: Windows
- Backend: Node.js and Express

## 4. Bugs and Observations

### OBS01 – Duplicate Course Validation

- API: POST /api/courses
- Observation: The API accepts duplicate course details.
- Expected behaviour: Duplicate courses should be prevented if duplicate validation is required.
- Actual behaviour: Both requests return successful course creation responses.
- Status: Duplicate validation not implemented in the existing code.
- Reported to: Member 4 (if applicable).

## 5. Conclusion

Course API basic functionality, filtering and validation scenarios were tested using Postman. Results, screenshots and observations were documented for further review.

## 6. Additional Testing – Pending

The following responsibilities are yet to be completed:

- Verify course data storage in courses.json.
- Verify whether the courseCreated event is triggered.
- Test Course API integration with Instructor API.
- Test Course API integration with Review API.
- Complete API documentation with sample requests and responses.
- Prepare and communicate confirmed bugs to Member 4.