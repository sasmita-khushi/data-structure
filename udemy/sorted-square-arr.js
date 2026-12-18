// function sortedSquareArray(array) {
//   return array.map((e) => e * e).sort((a, b) => a - b);
// }

// console.log(sortedSquareArray([1, 2, 3, 4, 5, 6]));

//OR
function sortedSquareArray(array) {
  let newarr = [];
  for (let i = 0; i < array.length; i++) {
    newarr.push(array[i] * array[i]);
  }
  newarr.sort(function (a, b) {
    return a - b;
  });
  return newarr;
}

console.log(sortedSquareArray([1, 2, 3, 4, 5, 6]));
