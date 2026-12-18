function findMedianSortedArrays(num1, num2) {
  let arr = num1.concat(num2);
  arr.sort((a, b) => a - b);
  let n = arr.length;
  if (n % 2 === 0) {
    return (arr[n / 2] + arr[n / 2 - 1]) / 2;
  } else {
    return arr[Math.floor(n / 2)];
  }
}

console.log(findMedianSortedArrays([1, 2, 3], [4, 6, 5]));
