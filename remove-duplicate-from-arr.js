// function removeDuplicateFromArr(arr) {
//   return [...new Set(arr)];
// }

function removeDuplicateFromArr(arr) {
  let uniqueArr = [];

  for (let i = 0; i < arr.length; i++) {
    if (!uniqueArr.includes(arr[i])) {
      uniqueArr.push(arr[i]);
    }
  }
  return uniqueArr;
}

console.log(removeDuplicateFromArr([1, 2, 2, 3, 4, 4, 5]));
