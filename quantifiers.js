/**
 * 
 * @param {[]} arr 
 * @param {Function} func
 */
const every = (arr, func) => {
    arr.forEach((e) => {
        if (!func(e)) {
            return false
        }
    })
    return true
}

/**
 * 
 * @param {[]} arr 
 * @param {Function} func
 */
const some = (arr, func) => {
    arr.forEach((e) => {
        if (func(e)) {
            return true
        }
    })
    return false
}

/**
 * 
 * @param {[]} arr 
 * @param {Function} func
 */
const none = (arr, func) => !some(arr, func)
small: [3, 6, 1, 7, 2]
mixed: [23, 4, 10, 25, 6]
big: [43, 30, 16, 57, 10]
console.log(some(mixed, greaterEq10), true)