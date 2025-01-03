const interpolation = ({ step, start, end, callback, duration }) => {
  let count = 0;
  let path = start;
  let interval = setInterval(() => {
    count += +(duration / step);
    callback([+count.toFixed(3), +path.toFixed(3)]);
    if (count >= duration) {
      clearInterval(interval);
    }
    path += end / step;
  }, duration / step);
};
