const sameAmount = (str, reg1, reg2) => {
  let tab1 = str.match(reg1) ? str.match(reg1) : [];
  let tab2 = str.match(reg2) ? str.match(reg1) : [];
  if (tab1.length == tab2.length) {
    return true;
  }
  return false;
};

