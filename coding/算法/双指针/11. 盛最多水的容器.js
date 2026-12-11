/**
 * @param {number[]} height
 * @return {number}
 */
var maxArea = function (height) {
  let res = 0;
  let l = 0,
    r = height.length - 1;
  while (l < r) {
    const temWater = (r - l) * Math.min(height[l], height[r]);
    res = Math.max(res, temWater);
    if (height[l] > height[r]) {
      r--;
    } else {
      l++;
    }
  }
  return res;
};
