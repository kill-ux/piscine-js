/**
 *
 * @param {{}} obj
 */
const flags = (obj) => {
  const res = { alias: {}, description: undefined };
  Object.keys(obj).forEach((key) => {
    res.alias[key[0]] = key;
  });
  Object.keys(res.alias).forEach((key) => {
    if (obj["help"] == undefined || obj["help"].includes(res.alias[key])) {
      if (res.description == undefined) {
        res.description = `-${key}, --${res.alias[key]}: ${
          obj[res.alias[key]]
        }`;
      } else {
        res.description = [
          ...(Array.isArray(res.description)
            ? res.description
            : [res.description]),
        ];
        res.description.push(
          `-${key}, --${res.alias[key]}: ${obj[res.alias[key]]}`
        );
      }
    }
  });

  return res;
};
