/**
 * @param {number[]} height
 * @return {number}
 */
var trap = function (height) {
  const stack = [];
  let res = 0;

  for (let i = 0; i < height.length; i++) {
    while (stack.length && height[stack[stack.length - 1]] < height[i]) {
      const p = stack.pop();
      if (stack.length) {
        const tem =
          (Math.min(height[i], height[stack[stack.length - 1]]) - height[p]) *
          (i - stack[stack.length - 1] - 1);
        res += tem;
      }
    }
    stack.push(i);
  }
  return res;
};
const height = [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1];
const res = trap(height);
console.log(res);
