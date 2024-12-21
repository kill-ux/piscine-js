const multiply = (a, b) => {
  if (a == Infinity || b == Infinity) {
    return Infinity;
  }
  let res = 0;
  let sgin = false;
  if (a < 0) {
    a = -a;
    sgin = true;
  }
  while (a > 0) {
    res += b;
    a--;
  }
  if (sgin) {
    return -res;
  }
  return res;
};

// const divide = (a, b) => {
//   if (a == Infinity || b == Infinity) {
//     return 0;
//   }
//   if (b == 0) {
//     return Infinity;
//   }
//   let count = 0;
//   while (a - b >= 0) {
//     count++;
//     a = a - b;
//   }
//   return count;
// };

// const modulo = (a, b) => {
//   if (b == 0) {
//     return NaN;
//   }
//   if (a == Infinity) {
//     return NaN;
//   }
//   let count = 0;
//   while (a - b >= 0) {
//     count++;
//     a = a - b;
//   }
//   return a;
// };
