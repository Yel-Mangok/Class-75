/*
Author: Yel Mangok John 
Problem: Classroom Scores Grid
*/

const scores = [
    [80, 75, 90],
    [60, 85, 70],
    [95, 88, 92]
];

for (let i = 0; i < scores.length; i++) {
    let sum = 0;

    for (let j = 0; j < scores.length; j++) {
        sum += scores[i][j];
    }
    const avarage = sum / scores[i].length;

    console.log(`student ${i} - avarage: ${avarage.toFixed(2)}`);

}
