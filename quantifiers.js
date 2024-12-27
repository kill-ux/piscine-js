/**
 * 
 * @param {[]} arr 
 * @param {Function} func
 */
const every = (arr,func) => {
    arr.forEach((e)=>{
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
const some = (arr,func) => {
    arr.forEach((e)=>{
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
const none = (arr,func) => {
    return !some(arr,func)
}