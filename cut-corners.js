const floor = (num) => {
  if (num > Number.MAX_SAFE_INTEGER) {
    return num;
  }
  if (num < 0) {
    return -ceil(-num);
  }
  let old = num * 10;
  let after = 0;
  while (old >= 0) {
    after = old;
    old -= 10;
  }
  num = (num * 10 - after) / 10;
  return num;
};

const ceil = (num) => {
  if (num > Number.MAX_SAFE_INTEGER) {
    return num;
  }
  if (num === Infinity) {
    return num;
  }
  if (num < 0) {
    return -floor(-num);
  }
  let old = num * 10;
  let after = 0;
  while (old >= 0) {
    after = old;
    old -= 10;
  }
  if (after == 0) {
    return num;
  }
  num = (num * 10 + (10 - after)) / 10;
  return num;
};

const trunc = (num) => {
  if (num > Number.MAX_SAFE_INTEGER) {
    return num;
  }
  if (num === Infinity) {
    return num;
  }
  if (num > 0) {
    return floor(num);
  } else {
    return ceil(num);
  }
};

const round = (num) => {
  if (num > Number.MAX_SAFE_INTEGER) {
    return num;
  }
  if (num === Infinity) {
    return num;
  }
  let old = Math.abs(num * 10);
  let after = 0;
  while (old >= 0) {
    after = old;
    old -= 10;
  }
  if (num < 0) {
    if (after < 5) {
      return ceil(num);
    } else {
      return floor(num);
    }
  }
  if (after < 5) {
    return floor(num);
  } else {
    return ceil(num);
  }
};

console.log(floor(100000000));
