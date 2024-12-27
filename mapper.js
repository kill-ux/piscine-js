
/**
 * 
 * @param {any[]} arr 
 * @param {Function} func 
 */
const map = (arr, func) => {
    let res = []
    arr.forEach((value, key) => res[key] = func(value,key))
    return res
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
            ...func(value,key),
        ]
    })
    return res
}

