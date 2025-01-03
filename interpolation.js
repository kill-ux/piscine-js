const interpolation = ({ step, start, end, callback, duration }) => {
  let count = 0;
  let path = start;
  let interval = setInterval(() => {
    count += +(duration / step);
    callback([+path.toFixed(2), +count.toFixed(2)]);
    if (count >= duration) {
      clearInterval(interval);
    }
    path += end / step;
  }, duration / step);
};
