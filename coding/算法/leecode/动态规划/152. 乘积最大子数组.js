/**
 * @param {number[]} nums
 * @return {number}
 */
var maxProduct = function (nums) {
  let min = 1,
    max = 1;
  let res = -Infinity;
  for (let i = 0; i < nums.length; i++) {
    [max, min] = [
      Math.max(max * nums[i], min * nums[i], nums[i]),
      Math.min(max * nums[i], min * nums[i], nums[i]),
    ];

    res = Math.max(max, res);
  }
  return res;
};

const nums = [-3, -1, -1];
console.log(maxProduct(nums));
