/**
 * @param {number[][]} grid
 * @return {number}
 */
var minPathSum = function (grid) {
  const m = grid.length;
  const n = grid[0].length;

  const dp = new Array(n).fill(Infinity);
  dp[0] = 0;
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      if (j === 0) {
        dp[j] = dp[j] + grid[i][j];
      } else {
        dp[j] = Math.min(dp[j - 1], dp[j]) + grid[i][j];
      }
    }
    console.log(dp);
  }
  return dp[n - 1];
};
const grid = [
  [1, 3, 1],
  [1, 5, 1],
  [4, 2, 1],
];
const res = minPathSum(grid);
console.log(res);
