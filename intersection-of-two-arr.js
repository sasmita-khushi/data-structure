function intersectionOfTwoArr(arr1, arr2) {
  let set = new Set(arr1);
  let result = new Set();

  for (let i = 0; i < arr2.length; i++) {
    if (set.has(arr2[i])) {
      result.add(arr2[i]);
    }
  }
  return [...result];
}

console.log(intersectionOfTwoArr([1, 2, 2, 3], [2, 2, 4]));
