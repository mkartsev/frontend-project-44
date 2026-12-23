import getRandomInteger from "../utils.js";

const MIN_NUMBER = 1;
const MAX_NUMBER = 100;

const isEven = (number) => number % 2 === 0;

const getRound = () => {
  const number = getRandomInteger(MIN_NUMBER, MAX_NUMBER);
  const answer = isEven(number) ? "yes" : "no";

  return [number, answer];
};

export default {
  rule: 'Answer "yes" if the number is even, otherwise answer "no".',
  getRound,
};
