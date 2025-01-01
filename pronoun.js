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
