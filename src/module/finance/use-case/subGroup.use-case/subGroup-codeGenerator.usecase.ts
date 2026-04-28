


export const subGroupCodeGenerator = async (subGroupName: string): Promise<string> => {
  if (!subGroupName || subGroupName.trim().length < 2) {
    throw new Error("subGroupName must have at least 2 characters");
  }

  const prefix = subGroupName.trim().slice(0, 2).toUpperCase();

  const maxLength = 10;
  const remainingLength = maxLength - prefix.length;

  let digits = "";
  for (let i = 0; i < remainingLength; i++) {
    digits += Math.floor(Math.random() * 10).toString();
  }

  return prefix + digits;
};