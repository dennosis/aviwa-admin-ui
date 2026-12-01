export const getDecimalSizes = (number: unknown) => {
  const [integerPart = "", decimalPart = ""] = String(number).split(".");
  return [integerPart.length, decimalPart.length];
};
