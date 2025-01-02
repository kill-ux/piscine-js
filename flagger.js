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

flags({
  invert: "inverts and object",
  "convert-map": "converts the object to an array",
  assign: "uses the function assign - assign to target object",
  help: ["assign", "invert"],
});

/*
{
  alias: { h: 'help', m: 'multiply', d: 'divide'}
  description: '-d, --divide: divides the values',
}
*/
