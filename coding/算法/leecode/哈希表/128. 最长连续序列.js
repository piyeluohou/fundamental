// 输入：nums = [100,4,200,1,3,2]
// 输出：4
// 解释：最长数字连续序列是 [1, 2, 3, 4]。它的长度为 4。
/**
 * @param {number[]} nums
 * @return {number}
 */
var longestConsecutive = function (nums) {
  const map = new Map();
  let res = 0;

  nums.forEach((num) => {
    if (!map.has(num)) {
      const leftLength = map.get(num - 1) || 0;
      const rightLength = map.get(num + 1) || 0;
      const total = leftLength + rightLength + 1;
      map.set(num, total);
      map.set(num - leftLength, total);
      map.set(num + rightLength, total);
      res = Math.max(res, total);
    }
  });
  return res;
};
