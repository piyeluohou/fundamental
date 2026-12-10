/**
 * @param {string} s
 * @return {string}
 */
var longestPalindrome = function (s) {
  let res = '';
  const findLongest = (l, r) => {
    while (l >= 0 && r < s.length && s[l] === s[r]) {
      l--;
      r++;
    }
    if (res.length < r - l - 1) {
      res = s.slice(l + 1, r);
    }
  };

  for (let i = 0; i < s.length; i++) {
    findLongest(i, i);
    findLongest(i, i + 1);
  }
  return res;
};
