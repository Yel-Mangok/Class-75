/*
Author: Yel Mangok John 
Problem: Highest Scoring Student
*/


const scores = [
    [80, 75, 90],
    [60, 85, 70],
    [95, 88, 92]
];


let topStudent = -1;
let highestAvarage = -Infinity;

for (let i = 0; i < scores.length; i++) {
    let sum = 0;
    const studentScore = scores[i]

    for (let j = 0; j < scores[i].length; j++) {
        sum += scores[i][j];
    }
    const avarage = sum / scores[i].length;

    if (avarage > highestAvarage) {
        highestAvarage = avarage;
        topStudent = i;
    }

}

console.log(`
    The student: ${topStudent}
    Highest avarage: ${highestAvarage.toFixed(2)}
    `);