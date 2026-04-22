export const addMilliseconds = (date: Date, milliseconds: number): Date =>
  new Date(date.getTime() + milliseconds);

export const isExpired = (date: Date): boolean => date.getTime() <= Date.now();
