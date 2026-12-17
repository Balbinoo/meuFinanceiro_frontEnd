export const formatDate = (date: string) => {
  return new Date(`${date}T00:00:00`).toLocaleDateString("pt-BR");
};

export const getMonthFromDate = (date: string): number => {
  return Number(date.split("-")[1]);
};

export const countMonthsFromDates = (
  oldestDate: string,
  newestDate: string,
): number => {
  const [oldestYear, oldestMonth] = oldestDate.split("-").map(Number);
  const [newestYear, newestMonth] = newestDate.split("-").map(Number);

  const oldestIndex = oldestYear * 12 + oldestMonth;
  const newestIndex = newestYear * 12 + newestMonth;

  return newestIndex - oldestIndex + 1;
};

export const showMonthYearNamesFromDate = (date: string): string => {
  const [year, month] = date.split("-").map(Number);

  return new Date(year, month - 1, 1).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });
};
