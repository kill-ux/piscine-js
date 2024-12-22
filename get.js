const get = (src, path) => {
  let tab = path.split(".");
  let res = src;
  for (let item of tab) {
    res = res[item];
    if (res == undefined) {
      return undefined;
    }
  }
  return res;
};
