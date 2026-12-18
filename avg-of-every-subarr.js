function averageOfEverySumOfSizek(arr, k) {
  let result = [];
  let windowSum = 0;

  for (let i = 0; i < k; i++) {
    windowSum += arr[i];
  }
  result.push(windowSum / k);

  // Slide the window
  for (let i = k; i < arr.length; i++) {
    windowSum = windowSum - arr[i - k] + arr[i];

    result.push(windowSum / k);
  }

  return result;
}

console.log(averageOfEverySumOfSizek([1, 3, 2, 6, -1, 4, 1, 8, 2], 5));
