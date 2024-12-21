const slice = (arr, start, end) => {
  if (end == undefined) {
    end = arr.length;
  }
  let res;
  if (Array.isArray(arr)) {
    res = [];
  } else {
    res = "";
  }
  let count = 0;
  let skip = 0;
  for (let item of arr) {
    if (skip >= start && skip < end) {
      res[count] = item;
      count++;
    }
    skip++;
  }
  return res;
};
