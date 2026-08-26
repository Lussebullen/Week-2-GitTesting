let scores: number[] = [85, 92, 78, 96, 88, 36, 28, 44, 78, 49];

//filtering/keeping scores that are greater than or equal to 50
let passingScores: number[] = scores.filter(score => score >= 50);

//use map to create a new array with the passing scores, creating grades like A, B, C, D, F based on the score ranges
let passingGrades: string[] = passingScores.map(score => {
    if (score >= 90) return 'A'; //90-100 is an A
    if (score >= 78) return 'B'; //78-89 is a B
    if (score >= 62) return 'C'; //62-77 is a C
    if (score >= 50) return 'D'; //50-61 is a D
    return 'F';
});

console.log(`Student (passing) grades: ${passingGrades}`);
let failingStudents: number = scores.length - passingScores.length;
console.log(`Number of failing students: ${failingStudents}`);