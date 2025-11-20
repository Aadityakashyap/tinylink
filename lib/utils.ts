export const withEllipsis = (str: string, max = 48) => {
  if (str.length <= max) return str;
  return str.slice(0, max - 1) + "…";
};
