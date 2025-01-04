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
          throw new Error(`x:${args}`);
        }
      });
  };
};

/**
 * @param {int} count
 * @param {Function} callback
 */
const timeout = (delay, callback) => {
  return async (...args) => {
    let err;
    setTimeout(() => {
      err = new Error("timeout");
    }, delay);
    return await callback(...args).then((value) => {
      if (err) {
        return err;
      } else {
        return value;
      }
    });
  };
};

