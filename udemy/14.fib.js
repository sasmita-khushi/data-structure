function fib(num) {
  function helper(num) {
    let result = [];
    let prev = 1;
    let next = 1;
    let nth = 0;
    for (let i = 0; i <= num; i++) {
      result.push(prev);
      nth = prev + next;
      prev = next;
      next = nth;
    }
    return result;
  }
  return helper(num)[num - 1];
}

console.log(fib(4));

//OR
// function fib(n){
//     if (n <= 2) return 1;
//     return fib(n-1) + fib(n-2);
// }
