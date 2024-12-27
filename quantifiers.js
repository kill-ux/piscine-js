/**
 * 
 * @param {[]} arr 
 * @param {Function} func
 */
const every = (arr, func) => {
    let go = true
    arr.forEach((e) => {
        if (!func(e)) {
            go = false
        }
    })
    return go
}

/**
 * 
 * @param {[]} arr 
 * @param {Function} func
 */
const some = (arr, func) => {
    let go = false
    arr.forEach((e) => {
        if (func(e)) {
            go = true
        }
    })
    return go
}

/**
 * 
 * @param {[]} arr 
 * @param {Function} func
 */
const none = (arr, func) => !some(arr, func)

