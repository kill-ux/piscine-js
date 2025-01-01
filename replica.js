const replica = (obj, ...objs) => {
  const res = { ...obj };
  objs.forEach((obj2) => {
    Object.keys(obj2).forEach((key) => {
      if (typeof res[key] == "object" && typeof obj2[key] == "object" && !Array.isArray(res[key]) && !Array.isArray(obj2[key]) ) {
        res[key] = replica(res[key], obj2[key]);
      } else {
        res[key] = obj2[key];
      }
    });
  });
  return res;
};

console.log(
  replica(
    {},
    { a: { b1: 1, c1: 2 } },
    { a: { b1: { d2: 1, e2: 2 } } },
    { a: { b1: { d2: { f3: 1, h3: 1 }, e2: { g3: 2 } } } },
    { a: { b1: { d2: { f3: { i4: 1 }, h3: 1 }, e2: { g3: 2 } } } }
  )
); //{ a: { b1: { d2: { f3: { i4: 1 }, h3: 1 }, e2: { g3: 2 } }, c1: 2 }

// console.log(replica({ a: { b: [2] } }, { a: [4] }).a); // [4]
