
const EventEmitter = require("events");

const eventEmitter = new EventEmitter();

eventEmitter.on("courseCreated", (data) => {
    console.log("New course created:", data.title);
});

eventEmitter.on("learnerEnrolled", (data) => {
    console.log("Learner enrolled:", data.enrollmentId);
});

eventEmitter.on("courseCompleted", (data) => {
    console.log("Course completed:", data.enrollmentId);
});

eventEmitter.on("reviewSubmitted", (data) => {
    console.log("New review submitted:", data.reviewId);
});

module.exports = eventEmitter;
