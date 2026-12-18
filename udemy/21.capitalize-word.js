function capitalizeWord(arr) {
  if (arr.length === 0) {
    return [];
  }
  return [arr[0].toUpperCase(), ...capitalizeWord(arr.slice(1))];
}

console.log(capitalizeWord(["hekko"]));
