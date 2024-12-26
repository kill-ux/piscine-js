const dayOfTheYear = (date1) => {
    let startOfYear = new Date(date1.getFullYear() + "-01-01");
    if (date1.getFullYear() < 100) {
        startOfYear = new Date("0001-01-01");
    }
    const diffTime = date1 - startOfYear;
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 1;
    return diffDays;
};