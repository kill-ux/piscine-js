/**
 *
 * @param {{}} nut
 * @param {Function} func
 */
const filterValues = (nut, func) => {
  const result = {};
  Object.keys(nut).forEach((key) => {
    if (func(nut[key])) {
      result[key] = nut[key];
    }
  });
  return result;
};

/**
 *
 * @param {{}} nut
 * @param {Function} func
 */
const mapValues = (nut, func) => {
  const result = {};
  Object.keys(nut).forEach((key) => {
    const value = func(nut[key]);
    result[key] = value;
  });
  return result;
};

/**
 *
 * @param {{}} nut
 * @param {Function} func
 */
const reduceValues = (nut, func) => {
  let result = 0;
  Object.keys(nut).forEach((key) => {
    result = func(nut[key],result,0);
  });
  return result;
};
