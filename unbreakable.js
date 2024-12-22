const join = (arr, sep) => {
  if (sep == undefined) {
    sep = ",";
  }
  let str = "";
  let index = 0;
  for (const item of arr) {
    str += item;
    if (index != arr.length - 1) {
      str += sep;
    }
    index++;
  }
  return str;
};

const split = (str, sep) => {
  let tab = [];
  let index = 0;
  if (sep.length > 1) {
    //
    let k = "";
    let last = 0;
    for (let i = 0; i < str.length; i++) {
      if (sep.length > 1) {
        k += str.slice(i, i + sep.length);
      }
      if (k == sep) {
        if (last == 0) {
          tab[index] = str.slice(last, i);
        } else {
          tab[index] = str.slice(last + sep.length, i);
        }
        index++;
        last = i;
        i = i + sep.length - 1;
      }
      k = "";
    }
    tab[index] = str.slice(last + sep.length);
    return tab;
    //
  } else {
    //
    let s = "";
    let skip = false;
    for (const char of str) {
      if (sep == "") {
        tab[index] = char;
        index++;
        skip = true;
      } else if (char == sep) {
        tab[index] = s;
        index++;
        s = "";
      } else {
        s += char;
      }
    }
    if (!skip) {
      tab[index] = s;
    }
    return tab;
    //
  }
};
