
function calculateAverageRating(reviews) {

    if (reviews.length === 0) {
        return 0;
    }

    const total = reviews.reduce(
        (sum, review) => sum + review.rating,
        0
    );

    return Number((total / reviews.length).toFixed(2));
}

function isCourseFull(course, enrollments) {

    const activeCount = enrollments.filter(
        e => e.courseId === course.courseId &&
             e.status === "active"
    ).length;

    return activeCount >= course.capacity;
}

module.exports = {
    calculateAverageRating,
    isCourseFull
};
