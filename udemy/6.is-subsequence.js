function isSubsequence(str1, str2) {
  let counter = 0;
  let newstr = "";
  for (let i = 0; i < str2.length; i++) {
    let c = str2[i];
    if (str1[counter] === c) {
      newstr += str1[counter];
      counter++;
      if (newstr === str1) {
        return true;
      }
    }
  }
  return false;
}
console.log(isSubsequence("hello", "hello world"));
console.log(isSubsequence("abc", "acb"));
