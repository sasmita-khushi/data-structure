function binarySearch(arr, val) {
  let leftPointer = 0;
  let rightPointer = arr.length - 1;

  while (leftPointer <= rightPointer) {
    let midpoint = Math.floor((leftPointer + rightPointer) / 2);
    if (val > arr[midpoint]) {
      leftPointer = midpoint + 1;
    } else if (val === arr[midpoint]) {
      return midpoint;
    } else {
      rightPointer = midpoint - 1;
    }
  }
  return -1;
}
console.log(binarySearch([1, 2, 3, 4, 5], 2)); //1
console.log(binarySearch([1, 2, 3, 4, 5], 3)); // 2
console.log(binarySearch([1, 2, 3, 4, 5], 5)); // 4
console.log(binarySearch([1, 2, 3, 4, 5], 6)); // -1
console.log(
  binarySearch(
    [
      5, 6, 10, 13, 14, 18, 30, 34, 35, 37, 40, 44, 64, 79, 84, 86, 95, 96, 98,
      99,
    ],
    10
  ) //2
);
