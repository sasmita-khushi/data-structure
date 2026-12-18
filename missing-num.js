function missingNumber(arr) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] !== i + 1) {
      return i + 1;
    }
  }
  return arr.length + 1;
}
console.log(missingNumber([1, 2, 4, 5, 6]));
