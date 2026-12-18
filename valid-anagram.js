function validAnagram(str1, str2) {
  if (str1.length !== str2.length) {
    return false;
  }
  let map = new Map();

  for (let i = 0; i < str1.length; i++) {
    map.set(str1[i], (map.get(str1[i]) || 0) + 1);
  }

  for (let j = 0; j < str2.length; j++) {
    if (!map.has(str2[j]) || map.get(str2[j]) === 0) {
      return false;
    }

    map.set(str2[j], map.get(str2[j]) - 1);
  }
  return true;
}

console.log(validAnagram("listen", "silent"));
console.log(validAnagram("hello", "world"));
