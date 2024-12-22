const split = (str, sep) => {
  let tab = [];
  let index = 0;
  let s = "";
  for (const char of str) {
    if (sep == "") {
      tab[index] = char;
      index++;
    } else if (char == sep) {
      tab[index] = s;
      index++;
      s = "";
    } else {
      s += char;
    }
  }
  tab[index] = s;
  return tab;
};

const join = (arr, sep) => {
  if (sep == undefined) {
    sep = ",";
  }
  let str = "";
  let index = 0;
  for (const item of arr) {
    str += item;
    if (index != arr.length-1) {
      str += sep;
    }
    index++;
  }
  return str;
};
