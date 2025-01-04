/**
 * @param {int} count
 * @param {Function} callback
 */
const retry = (count, callback) => {
  return async (...args) => {
    return await callback(...args)
      .then((v) => v)
      .catch((err) => {
        if (count != 0) {
          return retry(count - 1, callback)(...args);
        } else {
          return err ;
        }
      });
  };
};

