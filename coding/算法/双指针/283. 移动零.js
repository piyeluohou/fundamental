/**
 * @param {number[]} nums
 * @return {void} Do not return anything, modify nums in-place instead.
 */

var moveZeroes = function (nums) {
  let l = 0,
    r = 0;
  while (l < nums.length) {
    while (r < nums.length && nums[r] === 0) {
      r++;
    }
    nums[l] = nums[r] || 0;
    l++;
    r++;
  }
};
