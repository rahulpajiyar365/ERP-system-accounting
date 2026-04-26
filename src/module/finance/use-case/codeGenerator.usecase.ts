


export const codeGenerator = async (groupName: string): Promise<string> => {
  if (!groupName || groupName.trim().length < 2) {
    throw new Error("groupName must have at least 2 characters");
  }

  const prefix = groupName.trim().slice(0, 2).toUpperCase();

  const maxLength = 10;
  const remainingLength = maxLength - prefix.length;

  // generate random numeric string of required length
  let digits = "";
  for (let i = 0; i < remainingLength; i++) {
    digits += Math.floor(Math.random() * 10).toString();
  }

  return prefix + digits;
};