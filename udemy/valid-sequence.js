function validSequence(arr, sequence) {
  let countmatched = 0;
  for (e of arr) {
    if (e === sequence[countmatched]) {
      countmatched++;
      if (countmatched === sequence.length) {
        return true;
      }
    }
  }
  return false;
}

console.log(validSequence([5, 1, 22, 25, 6, -1, 8, 10], [1, 6, -1, 10]));
