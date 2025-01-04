/**
 *
 * @param {URL} path
 * @param {string} params
 */
const getJSON = async (path, params) => {
  let query = path + "?" + new URLSearchParams(params).toString();
  return fetch(query)
    .then((data) => {
      if (!data.ok) {
        throw Error(data.statusText);
      }
      let read = data.json();
      return read;
    })
    .then((v) => {
      return v.data || new Error(v.error);
    })
    .catch((err) => console.log(err));
};

const fakeFetch = async ({ data, error, ...opts } = {}) => ({
  ok: !opts.status,
  type: "basic",
  status: 200,
  statusText: "OK",
  json: async () => ({ data, error }),
  text: async () => JSON.stringify({ data, error }),
  ...opts,
});

// // const a = async () => {
// //   const error = `oops: ${Math.random()}`;
// //   fetch = (url) => fakeFetch({ url, error });

// //   console.log(await getJSON("/", { q: 1 }).then((err) => err.message), error);
// // };

// // const a = async () => {

// // fetch = (url) =>
// //     fakeFetch({ url, status: 500, statusText: 'Internal Server Error' })

// //   return eq(
// //     await getJSON('/', { q: 1 }).then(
// //       () => Promise.reject(Error('Should fail')),
// //       (err) => err.message
// //     ),
// //     'Internal Server Error'
// //   )
// //   };

// a();
