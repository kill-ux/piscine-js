const vow = (executor) => ({
  map: (callback) =>
    vow((resolve) => executor((value) => resolve(callback(value)))),
  run: () => executor((_) => _),
});

// vow((resolve) => resolve(100))
//   .map((n) => n + 5)
//   .map(console.log)
//   .run();

const func = (resolve) => resolve(100);
func((value) => value + 5)
