# L&T Course Management System

## Project Overview

The **L&T Course Management System** is a backend-based application developed using Node.js and Express.js. It provides APIs to manage courses, instructors, learners, enrollments and course reviews.

The system is designed to simplify course management by allowing users to create and retrieve course information, manage instructor and learner details, handle course enrollments, and submit and retrieve course reviews.

The application follows a modular backend structure, with separate route files for different functionalities. It uses JSON files for data storage and provides RESTful APIs for communication between modules.

## Objectives

- Develop a backend system for managing courses and related information.
- Provide REST APIs for course and user management.
- Implement input validation and error handling.
- Manage course enrollments and completion.
- Enable learners to submit reviews and ratings.
- Maintain data using JSON files.
- Implement event handling for important system activities.
- Ensure proper integration between different modules.

## Technologies Used

| Technology | Purpose |
|---|---|
| Node.js | Backend JavaScript runtime |
| Express.js | REST API development |
| JavaScript | Application logic |
| JSON | Data storage |
| Postman | API testing |
| Git | Version control |
| GitHub | Source code collaboration |

## Main Modules

### 1. Course Management
- Create new courses (with duplicate active course prevention per instructor).
- Retrieve all available courses.
- Retrieve individual course details using course ID.
- Filter courses by category.
- Filter courses by instructor ID.
- Filter courses by maximum fee.
- Retrieve course ratings.

### 2. Instructor Management
- Register instructors.
- Retrieve instructor details.
- Validate instructor information.
- Check instructor availability during course creation.

### 3. Learner Management
- Register learners.
- Retrieve learner information.
- Validate learner details.

### 4. Enrollment Management
- Manage learner course enrollments.
- Track enrollment information.
- Handle course completion.

### 5. Review Management
- Allow learners to submit course reviews.
- Validate review ratings.
- Retrieve reviews for a particular course.
- Calculate average course ratings.
- Prevent duplicate reviews where implemented.

## API Endpoints

The application runs on:

`http://localhost:3000`

### Course APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/courses` | Create a course |
| GET | `/api/courses` | Retrieve all courses |
| GET | `/api/courses/:id` | Retrieve course by ID |
| GET | `/api/courses/:id/rating` | Retrieve course rating |

### Instructor APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/instructors` | Register an instructor |
| GET | `/api/instructors` | Retrieve all instructors |

### Learner APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/learners` | Register a learner |
| GET | `/api/learners/:id` | Retrieve a learner by ID |

### Enrollment APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/enrollments` | Enroll a learner in a course |
| GET | `/api/enrollments/learner/:learnerId` | Retrieve enrollments by learner ID |
| GET | `/api/enrollments/course/:courseId` | Retrieve enrollments by course ID |
| PATCH | `/api/enrollments/:id/progress` | Update enrollment progress (`0–99`) |
| PATCH | `/api/enrollments/:id/complete` | Mark an enrollment as completed (`100%`) |

### Review APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/reviews` | Submit a review |
| GET | `/api/reviews/course/:courseId` | Retrieve course reviews |
| GET | `/api/reviews/courses/:id/rating` | Retrieve course rating |

## Project Structure

```text
l-t/
│
├── data/
│   ├── courses.json
│   ├── instructors.json
│   ├── learners.json
│   ├── enrollments.json
│   └── reviews.json
│
├── routes/
│   ├── courseRoutes.js
│   ├── instructorRoutes.js
│   ├── learnerRoutes.js
│   ├── enrollmentRoutes.js
│   └── reviewRoutes.js
│
├── utils/
│   ├── calculations.js
│   ├── events.js
│   └── storage.js
│
├── docs/
│   ├── final-integration-report.md
│   ├── presentation-guide.md
│   ├── course-api-testing/
│   │   ├── course-api-documentation.md
│   │   ├── enrollment-api-documentation.md
│   │   ├── test-report.md
│   │   └── screenshots/
│   └── review-api-testing/
│       └── review-api-documentation.md
│
├── postman/
│   └── LnT_Course_Management_API.postman_collection.json
│
├── server.js
├── package.json
├── package-lock.json
├── testcases.xlsx
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js installed.
- npm installed.
- Git installed.
- Postman (for API testing).

### Step 1: Clone the Repository

```bash
git clone https://github.com/NIYAANN2006/l-t.git
```

### Step 2: Navigate to the Project Directory

```bash
cd l-t
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Start the Server

```bash
node server.js
```

The server runs at:

`http://localhost:3000`

### Step 5: Test the APIs

Open Postman and send requests to the available API endpoints.

## Event Handling

The application uses Node.js EventEmitter to handle important events.

Examples include:

- `courseCreated` – triggered when a new course is created.
- `learnerEnrolled` – triggered when a learner enrolls in a course.
- `courseCompleted` – triggered when a course is completed.
- `reviewSubmitted` – triggered when a review is submitted.

## API Testing

The APIs are tested using Postman to verify:

- Successful API responses.
- HTTP status codes.
- Input validation.
- Error handling.
- Filtering functionality.
- Data storage.
- Event handling.
- Integration between modules.

Documentation, reports, and screenshots are available in:

- `docs/course-api-testing/course-api-documentation.md` (Course API docs)
- `docs/course-api-testing/enrollment-api-documentation.md` (Enrollment API docs)
- `docs/review-api-testing/review-api-documentation.md` (Review API docs)
- `docs/course-api-testing/test-report.md` (Course & Enrollment API test report + `TC01–TC38` screenshots)
- `docs/final-integration-report.md` (Member 4 Review API, 62/62 end-to-end verification, events & demo guide)
- `docs/presentation-guide.md` (Slide outline & live demo walkthrough)
- `postman/LnT_Course_Management_API.postman_collection.json` (Importable Postman collection v2.1.0)

The Excel test case tracker (`testcases.xlsx`) covers all 57 test cases (`TC01–TC57`).

## Data Storage

The application uses JSON files to store information related to:

- Courses
- Instructors
- Learners
- Enrollments
- Reviews

The application reads and updates these files through its backend utility functions.


## Future Enhancements

- Integrate a database such as MongoDB or MySQL.
- Implement user authentication and authorization.
- Develop a frontend interface.
- Improve error handling and logging.
- Add automated API testing.
- Implement additional validation and security features.

## Conclusion

The L&T Course Management System provides a modular backend solution for managing courses, instructors, learners, enrollments and reviews.

The project demonstrates REST API development, backend programming, JSON-based data management, event handling, API testing and collaborative software development using Git and GitHub.
