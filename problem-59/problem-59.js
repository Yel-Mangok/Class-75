/*
Author: Yel MAngok John 
Problem: Island Detection in a Grid
*/


const grid = [
    [1, 1, 0, 0, 0],
    [1, 1, 0, 0, 1],
    [0, 0, 1, 0, 1],
    [0, 0, 0, 1, 1]
];

let islandCount = 0;

//Declaration up, down, left, right
const Directions = [
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1]
];

for (let i = 0; i < grid.length; i++) {
    for (let j = 0; j < grid[i].length; j++) {
        if (grid[i][j] === 1) {
            islandCount++
        }

        //use stack to stimulate DFS
        const stack = [[i, j]];

        while (stack.length > 0) {
            const [row, col] = stack.pop();

            // Boundary + Visited checks

            if (
                row < 0 ||
                col < 0 ||
                row >= grid.length ||
                col >= grid.length ||
                grid[row][col] === 0
            ) {
                continue;
            }

            //mark as visited
            grid[row][col] = 0;

            // add neighbors to stack
            for (let d = 0; d < Directions.length; d++) {
                const newRow = row + Directions[d][0];
                const newCol = col + Directions[d][1];
                stack.push([newRow, newCol]);
            }
        }
    }
}

console.log(`Number of islands: ${islandCount}`);

