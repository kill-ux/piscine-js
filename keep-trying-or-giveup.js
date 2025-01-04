/**
 * @param {int} count
 * @param {Function} callback
 */
const retry = (count, callback) => {
  return async (...args) => {
    return await callback(...args)
      .then((v) => v)
      .catch(() => {
        if (count != 0) {
          return retry(count - 1, callback)(...args);
        } else {
          throw new Error(`x:${args}`) ;
        }
      });
  };
};

