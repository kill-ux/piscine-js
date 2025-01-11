/**
 *
 * @param {{} | []} obj
 */
const deepCopy = (obj) => {
  if (typeof obj == "object" && !Array.isArray(obj))
    return Object.fromEntries(deepCopy(Object.entries(obj)));
  return obj.map((arr) => (Array.isArray(arr) ? deepCopy(arr) : arr));
};
