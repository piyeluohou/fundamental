/**
 * @param {number[]} prices
 * @param {number} fee
 * @return {number}
 */
var maxProfit = function (prices, fee) {
  // have
  let dp0 = -prices[0];
  // no
  let dp1 = 0;
  for (let i = 0; i < prices.length; i++) {
    const predp0 = dp0;
    dp0 = Math.max(dp0, dp1 - prices[i]);
    dp1 = Math.max(predp0 - fee + prices[i], dp1);
  }
  return dp1;
};

const prices = [1, 3, 2, 8, 4, 9];
const res = maxProfit(prices, 2);
console.log(res);
