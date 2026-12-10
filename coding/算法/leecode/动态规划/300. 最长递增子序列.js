/**
 * @param {number[]} nums
 * @return {number}
 */
// var lengthOfLIS = function (nums) {
//   const dp = new Array(nums.length).fill(1);
//   let res = 1;

//   for (let i = 1; i < nums.length; i++) {
//     for (let j = 0; j < i; j++) {
//       if (nums[j] < nums[i]) {
//         dp[i] = Math.max(dp[i], dp[j] + 1);
//       }
//     }

//     res = Math.max(dp[i], res);
//   }
//   return res;
// };

/**
 * @param {number[]} nums
 * @return {number}
 */
// var lengthOfLIS = function (nums) {
//   const dp = new Array(nums.length).fill(1);
//   let res = 1;
//   for (let i = 1; i < nums.length; i++) {
//     for (let j = 0; j < i; j++) {
//       if (nums[i] > nums[j]) {
//         dp[i] = Math.max(dp[i], dp[j] + 1);
//       }
//     }
//     res = Math.max(res, dp[i]);
//   }

//   return res;
// };

var lengthOfLIS = function (nums) {
  const tails = [nums[0]];
  for (let i = 1; i < nums.length; i++) {
    let l = 0,
      r = tails.length;
    while (l < r) {
      const mid = Math.floor((l + r) / 2);
      if (nums[i] > tails[mid]) {
        l = mid + 1;
      } else {
        r = mid;
      }
    }
    tails[l] = nums[i];
  }
  return tails.length;
};

const nums = [0, 1, 0, 3, 2, 3];
const res = lengthOfLIS(nums);
console.log(res);
