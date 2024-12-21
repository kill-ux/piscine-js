const floor = (num) => {
  if (num < 0) {
    return -ceil(-num);
  }
  let result = 0;
  let increment = 1;

  // Scale the increments to handle large numbers efficiently
  while (result + increment <= num) {
    if (result + increment * 10 <= num) {
      increment *= 10;
    } else if (result + increment <= num) {
      result += increment;
    } else {
      increment /= 10;
    }
  }
  return result;
};

const ceil = (num) => {
  if (num === Infinity) {
    return num;
  }
  if (num < 0) {
    return -floor(-num);
  }
  let result = 0;
  let increment = 1;

  // Scale the increments to handle large numbers efficiently
  while (result + increment < num) {
    if (result + increment * 10 <= num) {
      increment *= 10;
    } else if (result + increment < num) {
      result += increment;
    } else {
      increment /= 10;
    }
  }
  return result === num ? result : result + 1;
};

// Other functions remain unchanged
const trunc = (num) => {
  if (num === Infinity || num === -Infinity) {
    return num; // Handle infinity cases
  }
  if (num < 0) {
    let result = 0;
    let increment = 1;

    // Dynamically scale increments for large numbers
    while (result - increment > num) {
      if (result - increment * 10 > num) {
        increment *= 10;
      } else if (result - increment > num) {
        result -= increment;
      } else {
        increment /= 10;
      }
    }
    return result;
  } else {
    let result = 0;
    let increment = 1;

    // Dynamically scale increments for large numbers
    while (result + increment <= num) {
      if (result + increment * 10 <= num) {
        increment *= 10;
      } else if (result + increment <= num) {
        result += increment;
      } else {
        increment /= 10;
      }
    }
    return result;
  }
};

const round = (num) => {
  if (num === Infinity) {
    return num;
  }
  let integerPart = trunc(num);
  let fractionalPart = num - integerPart;

  if (num < 0) {
    return fractionalPart <= -0.5 ? integerPart - 1 : integerPart;
  }
  return fractionalPart >= 0.5 ? integerPart + 1 : integerPart;
};
