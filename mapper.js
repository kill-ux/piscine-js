
/**
 * 
 * @param {any[]} arr 
 * @param {Function} func 
 */
const map = (arr, func) => {
    arr.forEach((value, key) => arr[key] = func(value))
    return arr
}



/**
 * 
 * @param {any[]} arr 
 * @param {Function} func 
 */
const flatMap = (arr, func) => {
    let res = []
    arr.forEach((value, key) => {
        res = [
            ...res,
            ...func(value),
        ]
    })
    return res
}













