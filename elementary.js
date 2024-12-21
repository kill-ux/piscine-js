const multiply = (a, b) => {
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

const divide = (a, b) => {
  let count = 0;
  while (a - b >= 0) {
    count++;
    a = a - b;
  }
  return count;
};

const modulo = (a, b) => {
  let count = 0;
  while (a - b >= 0) {
    count++;
    a = a - b;
  }
  return a;
};
