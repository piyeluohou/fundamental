/**
 * @param {string[]} strs
 * @return {string[][]}
 */
var groupAnagrams = function (strs) {
  const map = new Map();
  for (let i = 0; i < strs.length; i++) {
    const arr = new Array(26).fill(0);
    for (let j = 0; j < strs[i].length; j++) {
      const idx = strs[i][j].charCodeAt(0) - 'a'.charCodeAt(0);
      arr[idx]++;
    }
    const str = arr.join('-');
    if (map.has(str)) {
      map.set(str, [...map.get(str), strs[i]]);
    } else {
      map.set(str, [strs[i]]);
    }
  }

  return [...map.values()];
};

const strs = ['eat', 'tea', 'tan', 'ate', 'nat', 'bat'];
const res = groupAnagrams(strs);
console.log(res);
