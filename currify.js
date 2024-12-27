
/**
 * @param {Function} func - 
 * @returns {Function}
 */
const currify = func => {
    return function curried(...args) {
        if (args.length >= func.length) {
            return func(...args);
        } else {
            return (...args2) => {
                args.push(...args2)
                return curried(...args);
            }
        }
    }
};
