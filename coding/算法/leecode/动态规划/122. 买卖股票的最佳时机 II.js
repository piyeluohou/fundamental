/**
 * @param {number[]} prices
 * @return {number}
 */
var maxProfit = function (prices) {
  const dp = new Array(prices.length).fill(0).map(() => new Array(2).fill(-Infinity));
  for (let i = 0; i < prices.length; i++) {
    if (i === 0) {
      // has
      dp[i][0] = -prices[0];
      // no
      dp[i][1] = 0;
    } else {
      dp[i][0] = Math.max(dp[i - 1][1] - prices[i], dp[i - 1][0]);
      dp[i][1] = Math.max(dp[i - 1][1], dp[i - 1][0] + prices[i]);
    }
  }

  return Math.max(dp[prices.length - 1][1], 0);
};

const prices = [7, 1, 5, 3, 6, 4];
const res = maxProfit(prices);
console.log(res);
