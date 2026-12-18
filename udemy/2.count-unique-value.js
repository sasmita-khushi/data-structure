function countUniqueValue(arr) {
  if (arr.length === 0) return 0;

  let leftPointer = 0;
  let rightPointer = arr.length - 1;
  let PrevLeft = arr[0];
  let PrevRight = arr[rightPointer];
  let count = arr[rightPointer] !== arr[leftPointer] ? 2 : 1;

  while (leftPointer < rightPointer) {
    let left = arr[leftPointer];
    let right = arr[rightPointer];

    if (PrevLeft !== left) {
      count++;
      PrevLeft = left;
    }
    if (PrevRight !== right && right !== left) {
      count++;
      PrevRight = right;
    }
    leftPointer++;
    rightPointer--;
  }
  return count;
}
console.log(countUniqueValue([1, 1, 1, 1, 1, 1, 3]));
