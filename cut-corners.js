const floor = (num) => {
    if (num > Number.MAX_SAFE_INTEGER || num < Number.MAX_SAFE_INTEGER ) {
      return num;
    }
    if (num === Infinity) {
      return num;
    }
    if (num < 0) {
      return -ceil(-num);
    }
    let rest = num * 10;
    let c = rest;
    let lostNum = 0;
    let lostCounter = 0;
  
    while (rest > 1000) {
      rest -= 10 * lostCounter;
      lostNum += 10 * lostCounter;
      lostCounter++;
      if (rest === Infinity) {
        return Infinity;
      }
    }
    while (rest >= 10) {
      rest -= 10;
    }
    return (c - rest) / 10 + lostNum;
  };
  
  const ceil = (num) => {
    if (num > Number.MAX_SAFE_INTEGER || num < Number.MAX_SAFE_INTEGER ) {
      return num;
    }
    if (num === Infinity) {
      return num;
    }
    if (num < 0) {
      return -floor(-num);
    }
    let rest = num * 10;
    let c = rest;
    let lostNum = 0;
    let lostCounter = 0;
  
    while (rest > 1000) {
      rest -= 10 * lostCounter;
      lostNum += 10 * lostCounter;
      lostCounter++;
      if (rest === Infinity) {
        return Infinity;
      }
    }
    while (rest >= 10) {
      rest -= 10;
    }
    if (rest === 0) {
      return num;
    }
    return (c + (10 - rest)) / 10;
  };
  
  const trunc = (num) => {
    if (num > Number.MAX_SAFE_INTEGER || num < Number.MAX_SAFE_INTEGER ) {
      return num;
    }
    if (num === Infinity) {
      return num;
    }
    if (num < 0) {
      return ceil(num);
    }
    return floor(num);
  };
  
  const round = (num) => {
    if (num > Number.MAX_SAFE_INTEGER || num < Number.MAX_SAFE_INTEGER ) {
      return num;
    }
    if (num === Infinity) {
      return num;
    }
    let rest = Math.abs(num * 10);
    let c = rest;
    let lostNum = 0;
    let lostCounter = 0;
  
    while (rest > 1000) {
      rest -= 10 * lostCounter;
      lostNum += 10 * lostCounter;
      lostCounter++;
      if (rest === Infinity) {
        return Infinity;
      }
    }
    while (rest >= 10) {
      rest -= 10;
    }
  
    if (num > 0) {
      if (rest < 5) {
        return floor(num);
      } else {
        return ceil(num);
      }
    }
    if (rest < 5) {
      return ceil(num);
    } else {
      return floor(num);
    }
  };
