export const joinClassNames = (classNames: unknown[]): string =>
  classNames
    .filter(
      (cls): cls is string => typeof cls === "string" && cls.trim().length > 0,
    )
    .join(" ");

export const classes = (...args: unknown[]): string =>
  joinClassNames(args.flat(Infinity));
