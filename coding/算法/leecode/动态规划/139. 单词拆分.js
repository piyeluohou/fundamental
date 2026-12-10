/**
 * @param {string} s
 * @param {string[]} wordDict
 * @return {boolean}
 */
var wordBreak = function (s, wordDict) {
  const wSet = new Set(wordDict);
  const dp = new Array(s.length + 1).fill(false);
  dp[0] = true;

  for (let i = 1; i <= s.length; i++) {
    for (let j = i - 1; j >= 0; j--) {
      const tem = s.slice(j, i);
      if (dp[j] === false) {
        continue;
      }
      if (wSet.has(tem)) {
        dp[i] = true;
        break;
      }
    }
  }
  return dp[s.length];
};
