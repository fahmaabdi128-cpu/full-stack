const examTitle = "JavaScript Basics Exam";

function createStudent(name) {
    let score = 0;

    return {
        name,
        submitAnswer(points) {
            if (points > 0) {
                const pointsToAdd = points;
                score += pointsToAdd;
            }
        },
        getScore() {
            return score;
        }
    };
}

const student1 = createStudent("Aisha");
const student2 = createStudent("Brian");

student1.submitAnswer(10);
student2.submitAnswer(5);

console.log(student1.getScore());
console.log(student2.getScore());

console.log(student1.score);
console.log(student2.score);

console.log(examTitle);
