export const categoryColors: Record<string, string> = {
  Housing: "#4F7A65",
  Food: "#9BBF8A",
  Shopping: "#C58A64",
  Transport: "#6B91A8",
  Health: "#C06C70",
  Entertainment: "#9276A8",
  Education: "#B9A267",
  Other: "#87909A",
};

export const getCategoryColor = (category: string): string => {
  return categoryColors[category] ?? "#999999";
};

export const getIncomeColor = () => {
  return "#4F7A65";
};

export const getExpenseColor = () => {
  return "#A85D5D";
};
