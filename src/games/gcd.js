import getRandomInteger from "../utils.js";

const MIN_NUMBER = 1;
const MAX_NUMBER = 100;

const getGreatestCommonDivisor = (firstNumber, secondNumber) => {
  let left = firstNumber;
  let right = secondNumber;

  while (right !== 0) {
    const remainder = left % right;
    left = right;
    right = remainder;
  }

  return left;
};

const getRound = () => {
  const firstNumber = getRandomInteger(MIN_NUMBER, MAX_NUMBER);
  const secondNumber = getRandomInteger(MIN_NUMBER, MAX_NUMBER);
  const question = `${firstNumber} ${secondNumber}`;
  const answer = getGreatestCommonDivisor(firstNumber, secondNumber);

  return [question, answer];
};

export default {
  rule: "Find the greatest common divisor of given numbers.",
  getRound,
};
