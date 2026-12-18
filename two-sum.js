function twoSum(arr, target) {
  let map = new Map();
  for (let i = 0; i < arr.length; i++) {
    let anotherNum = target - arr[i];
    if (map.has(anotherNum)) {
      return [map.get(anotherNum), i];
    }
    map.set(arr[i], i);
  }
  return [];
}

console.log(twoSum([2, 3, 5, 7], 9)); //[0,3]
