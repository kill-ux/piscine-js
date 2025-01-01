/**
 *
 * @param {string} str
 */
const pronoun = (str) => {
  let res = {};
  const pronoun = ["i", "you", "he", "she", "it", "they", "we"];
  let tab = str.split(" ");
  tab.forEach((word, index) => {
    if (pronoun.includes(word)) {
      if (res[word]) {
        if (!pronoun.includes(tab[index + 1])) {
          res[word].word.push(tab[index + 1]);
        }
        res[word].count++;
      } else {
        res[word] = { word: [], count: 1 };
        if (!pronoun.includes(tab[index + 1])) {
          res[word].word.push(tab[index + 1]);
        }
      }
    }
  });
  return res;
};

console.log(
  pronoun("I buy,\ni to,\nYOU buy,\nit have,\nIt buys,\nit is,\nyou go")
);

/*
{
    i: { word: ["buy", "to"], count: 2 },
    you: { word: ["buy", "go"], count: 2 },
    it: { word: ["have", "buys", "is"], count: 3 },
  }
*/
