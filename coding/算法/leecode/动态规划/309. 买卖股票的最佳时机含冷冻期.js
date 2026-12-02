/**
 * @param {number[]} prices
 * @return {number}
 */
var maxProfit = function (prices) {
  let dp0 = -prices[0]; // 持有
  let dp1 = 0; // no 当日无交易
  let dp2 = 0; // no 当日交易

  for (let i = 1; i < prices.length; i++) {
    const predp0 = dp0;
    dp0 = Math.max(dp0, dp1 - prices[i]);
    dp1 = Math.max(dp1, dp2);
    dp2 = predp0 + prices[i];
  }

  return Math.max(dp1, dp2);
};

const prices = [1, 2, 3, 0, 2];
const res = maxProfit(prices);
console.log(res);
