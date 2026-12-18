function lengthOfLongestSubstring(s) {
  let obj = {};
  let count = 0;
  for (let i = 0; i < s.length; i++) {
    if (!obj[s[i]]) {
      obj = obj[s[i]];
      count++;
    } else {
      return count;
    }
  }
  return 1;
}
console.log(lengthOfLongestSubstring("abcabcbb"));
