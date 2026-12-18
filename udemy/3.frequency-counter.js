function SameFrequency(int1, int2) {
  int1 = int1.toString();
  int2 = int2.toString();

  if (int1.length !== int2.length) {
    return false;
  }
  let objA = {};
  let objB = {};

  for (let i = 0; i < int1.length; i++) {
    if (!objA[int1[i]]) {
      objA[int1[i]] = 1;
    } else {
      objA[int1[i]] += 1;
    }
  }

  for (let j = 0; j < int2.length; j++) {
    if (!objB[int2[j]]) {
      objB[int2[j]] = 1;
    } else {
      objB[int2[j]] += 1;
    }
  }

  for (let prop in objA) {
    if (objA[prop] !== objB[prop]) {
      return false;
    }
  }
  return true;
}
console.log(SameFrequency(218, 821));
