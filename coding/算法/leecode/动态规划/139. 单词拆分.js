/**
 * @param {string} s
 * @param {string[]} wordDict
 * @return {boolean}
 */
var wordBreak = function (s, wordDict) {
  const wSet = new Set(wordDict);
  const dp = new Array(s.length);

  const findStr = (index) => {
    if (index === s.length) {
      return true;
    }
    if (dp[index] !== undefined) return dp[index];
    for (let i = index + 1; i < s.length; i++) {
      const tem = s.slice(index, i);
      if (wSet.has(tem) && findStr(i)) {
        dp[index] = true;
        return true;
      }
    }
    dp[index] = false;
    return false;
  };
  return findStr(0);
};
