/**
 * @param {number[]} nums
 * @return {number[][]}
 */

var threeSum = function (nums) {
  const res = [];
  nums.sort((a, b) => a - b);

  for (let i = 0; i < nums.length - 1; i++) {
    let l = i + 1,
      r = nums.length - 1;
    if (nums[i] > 0) {
      break;
    }
    while (l < r) {
      if (nums[r] < 0) {
        break;
      }
      const temSum = nums[i] + nums[l] + nums[r];

      if (temSum === 0) {
        res.push([nums[i], nums[l], nums[r]]);
        while (l < r && nums[l] === nums[l + 1]) {
          l++;
        }
        while (l < r && nums[r] === nums[r - 1]) {
          r--;
        }
        l++;
        r--;
      } else if (temSum > 0) {
        r--;
      } else {
        l++;
      }
    }
    while (nums[i] === nums[i + 1]) {
      i++;
    }
  }
  return res;
};

const nums = [1, 2, 0, 1, 0, 0, 0, 0];
const res = threeSum(nums);
console.log(res);
