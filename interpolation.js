const interpolation = ({ step, start, end, callback, duration }) => {
  let count = 0;
  let path = start;
  let interval = setInterval(() => {
    console.log(duration / step)
    count += +(duration / step);
    callback([+path.toFixed(2), +count.toFixed(2)]);
    if (count >= duration) {
      clearInterval(interval);
    }
    path += (end - start) / step;
  }, duration / step);
};

interpolation({
  step: 10,
  start: 2,
  end: 6,
  duration: 4,
  callback: console.log,
});
