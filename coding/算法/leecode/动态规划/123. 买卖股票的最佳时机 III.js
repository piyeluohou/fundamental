/**
 * @param {number[]} prices
 * @return {number}
 */
var maxProfit = function (prices) {
  let dp0 = -prices[0];
  let dp1 = 0;
  let dp2 = -prices[0];
  let dp3 = 0;
  for (let i = 1; i < prices.length; i++) {
    const predp0 = dp0;
    const predp1 = dp1;
    const predp2 = dp2;
    const predp3 = dp3;
    dp0 = Math.max(predp0, -prices[i]);
    dp1 = Math.max(predp1, predp0 + prices[i]);
    dp2 = Math.max(predp2, predp1 - prices[i]);
    dp3 = Math.max(predp3, predp2 + prices[i]);
  }
  return Math.max(dp1, dp3);
};
