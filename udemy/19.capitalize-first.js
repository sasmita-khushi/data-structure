function capitalizeFirst(arr) {
  if (arr.length === 0) {
    return [];
  }
  let x = arr[0].split("");

  x[0] = x[0].toUpperCase();
  console.log(x);

  x = x.join("");
  return [x, ...capitalizeFirst(arr.slice(1))];
}
console.log(capitalizeFirst(["car", "taco", "banana"])); // ['Car','Taco','Banana'])
