/**
 * @param {string[]}arr
 * @returns {array}
 */
const filterShortStateName = arr => arr.filter(e => e.length < 7)

const regV = /[aeiou]/i
/**
 * @param {string[]}arr
 * @returns {boolean}
 */
const filterStartVowel = arr => arr.filter(e => {
    if (regV.test(e[0])) {
        return true
    } else {
        return false
    }
})

/**
 * @param {string[]}arr
 * @param {int}num
 * @returns {array}
 */
const filter5Vowels = (arr, num = 5) => arr.filter(e => e.match(new RegExp(regV, 'gi')) != null && e.match(new RegExp(regV, 'gi')).length >= num)


/**
 * @param {string[]}arr
 * @returns {array}
 */
const filter1DistinctVowel = arr => arr.filter(e => e.match(new RegExp(regV, 'gi')) != null && new Set(e.match(new RegExp(regV, 'gi'))).size == 1)


/**
 * @param {object[]}arr
 * @returns {array}
 */
const multiFilter = arr => arr.filter(e => filterShortStateName([e.capital]).length != 0 &&
    filterStartVowel([e.name]).length != 0 &&
    filter5Vowels([e.tag], 1).length != 0 &&
    e.region !== "South"
)

let arr1 = ['Alabama', 'Alaska',
    'Arizona',
    'Arkansas',
    'California',
    'Colorado',
    'Connecticut',
    'Delaware',
    'Florida',
    'Georgia',
    'Hawaii',
    'Idaho',
    'Illinois',
    'Indiana',
    'Iowa',
    'Kansas',
    'Kentucky',
    'Louisiana',
    'Maine',
    'Maryland',
    'Massachusetts',
    'Michigan',
    'Minnesota',
    'Mississippi',
    'Missouri',
    'Montana',
    'Nebraska',
    'Nevada',
    'New Hampshire',
    'New Jersey',
    'New Mexico',
    'New York',
    'North Carolina',
    'North Dakota',
    'Ohio',
    'Oklahoma',
    'Oregon',
    'Pennsylvania',
    'Rhode Island',
    'South Carolina',
    'South Dakota',
    'Tennessee',
    'Texas',
    'Utah',
    'Vermont',
    'Virginia',
    'Washington',
    'West Virginia',
    'Wisconsin',
    'Wyoming',]

console.log(filter1DistinctVowel(arr1))