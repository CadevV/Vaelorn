export const dice = (value) => {
  const min = 1;
  const max = value;

  const result = Math.floor(Math.random() * (max - min + 1) + min);

  console.log(result);

  return result;
};
