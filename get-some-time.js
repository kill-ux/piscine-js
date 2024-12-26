const firstDayWeek = (week, year) => {
  year = parseInt(year, 10);
  const janFirst = new Date(year, 0, 1);
  const janFirstDay = janFirst.getDay();
  const firstMondayOffset = janFirstDay === 0 ? 1 : 8 - janFirstDay;

  const firstMonday = new Date(year, 0, firstMondayOffset);
  console.log(firstMonday);

  const targetDate = new Date(firstMonday);
  targetDate.setDate(firstMonday.getDate() + (week - 1) * 7 - 6);
  console.log(targetDate);

  if (targetDate < janFirst) {
    return `01-01-${year}`;
  }

  // Format the date as dd-mm-yyyy
  const day = String(targetDate.getDate()).padStart(2, "0");
  const month = String(targetDate.getMonth() + 1).padStart(2, "0");
  return `${day}-${month}-${targetDate.getFullYear()}`;
};

console.log(firstDayWeek(1, "1000")); // '01-01-1000'

console.log(firstDayWeek(52, "1000")); // '22-12-1000'

console.log(firstDayWeek(2, "0001")); // '08-01-0001'

console.log(firstDayWeek(43, "1983")); // '17-10-1983'

console.log(firstDayWeek(23, "0091")); // '04-06-0091'

console.log(firstDayWeek(2, "2017")); // '02-01-2017'
