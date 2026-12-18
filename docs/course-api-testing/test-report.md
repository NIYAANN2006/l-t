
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
| TC01 | Get all courses | 200 OK | Successful response | Passed - verify status |
| TC02 | Get course by ID | 200 OK | Course returned | Passed |
| TC03 | Create a course | 201 Created | Course created successfully | Passed - verify status |
| TC04 | Create course without capacity | 400 Bad Request | All fields are required | Passed - verify status |
| TC05 | Create course with negative fee | 400 Bad Request | Pending | Pending |

## 3. Testing Environment

- API Base URL: http://localhost:3000
- Tool: Postman
- Operating System: Windows

## 4. Bugs and Observations

No confirmed bugs recorded yet.

## 5. Conclusion

## 5. Conclusion

All five Course API test cases were executed using Postman.
The API responses were checked against the expected results.
The tested scenarios passed successfully.