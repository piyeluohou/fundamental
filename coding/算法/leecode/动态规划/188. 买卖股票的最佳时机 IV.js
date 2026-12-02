/**
 * @param {number} k
 * @param {number[]} prices
 * @return {number}
 */
var maxProfit = function (k, prices) {
  const buyArr = new Array(prices.length).fill(0).map(() => new Array(k + 1).fill(-prices[0]));
  const sellArr = new Array(prices.length).fill(0).map(() => new Array(k + 1).fill(0));
  for (let i = 1; i < prices.length; i++) {
    for (let j = 1; j <= k; j++) {
      buyArr[i][j] = Math.max(buyArr[i - 1][j], sellArr[i - 1][j - 1] - prices[i]);
      sellArr[i][j] = Math.max(sellArr[i - 1][j], buyArr[i - 1][j] + prices[i]);
    }
  }
  return Math.max(...sellArr[prices.length - 1]);
};
