function twoNumSum(arr, targetSum) {
  let hash = {};
  for (let e of arr) {
    let x = targetSum - e;
    if (hash[e]) {
      return [e, targetSum - e];
    } else {
      hash[x] = true;
    }
  }
  return [];
}
console.log(twoNumSum([3, 5, -4, 8, 11, 1, -1, 6], 10));
