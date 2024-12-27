/**
 * @param {string[]}arr
 * @returns {array}
 */
const filterShortStateName = arr => arr.filter(e => e.length < 7)

const regV = /[aeiou]/gi
/**
 * @param {string[]}arr
 * @returns {boolean}
 */
const filterStartVowel = arr => arr.filter(e => regV.test(e))

/**
 * @param {string[]}arr
 * @param {int}num
 * @returns {array}
 */
const filter5Vowels = (arr, num = 5) => arr.filter(e => e.match(regV) != null && e.match(regV).length >= num)


/**
 * @param {string[]}arr
 * @returns {array}
 */
const filter1DistinctVowel = arr => arr.filter(e => e.match(regV) != null && new Set(e.match(regV)).size == 1)


/**
 * @param {object[]}arr
 * @returns {array}
 */
const multiFilter = arr => arr.filter(e => filterShortStateName([e.capital]).length != 0 &&
    filterStartVowel([e.name]).length != 0 &&
    filter5Vowels([e.tag], 1).length != 0 &&
    e.region !== "South"
)

