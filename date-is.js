const isValid = (date) => {
  if (date == null) {
    return false;
  }
  let newdate = new Date();
  return newdate.setTime(date) ? true : false;
};
const isAfter = (d1, d2) => date != null && d1.getTime() > d2.getTime();
const isBefore = (d1, d2) => date != null && d1.getTime() < d2.getTime();
const isFuture = (date) => isValid(date) && isAfter(date, new Date());
const isPast = (date) => isValid(date) && isBefore(date, new Date());
