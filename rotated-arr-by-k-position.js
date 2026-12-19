function rotatedArrByKPosition(arr, k) {
  k = k % arr.length;

  for (let i = 0; i < k; i++) {
    let last = arr.pop();
    arr.unshift(last);
  }
  return arr;
}

console.log(rotatedArrByKPosition([1, 2, 3, 4, 5], 2));
