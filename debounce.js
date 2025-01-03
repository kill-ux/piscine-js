//my programm
let stop;
let res;
/**
 *
 * @param {Function} func
 * @param {int} wt
 */
const debounce = (func, wt = 0) => {
  if (stop != undefined) {
    clearTimeout(stop);
  }
  stop = setTimeout(() => {
    res = func();
  }, wt);
  return res;
};
