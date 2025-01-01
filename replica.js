const replica = (obj, ...objs) => {
  const res = { ...obj };
  objs.forEach((obj2) => {
    Object.keys(obj2).forEach((key) => {
      res[key] = obj2[key];
    });
  });
  return res;
};



