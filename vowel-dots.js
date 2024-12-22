const vowelDots = (str) => {
  const vowels = /[aeiou]/gi;
  let res = "";
  for (const item of str) {
    if (item.match(vowels)) {
      res += item + ".";
    } else {
      res += item;
    }
  }
  return res;
};
