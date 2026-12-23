import getRandomInteger from "../utils.js";

const MIN_NUMBER = 1;
const MAX_NUMBER = 100;

const isPrime = (number) => {
  if (number < 2) {
    return false;
  }

  for (let divisor = 2; divisor * divisor <= number; divisor += 1) {
    if (number % divisor === 0) {
      return false;
    }
  }

  return true;
};

const getRound = () => {
  const number = getRandomInteger(MIN_NUMBER, MAX_NUMBER);
  const answer = isPrime(number) ? "yes" : "no";

  return [number, answer];
};

export default {
  rule: 'Answer "yes" if given number is prime. Otherwise answer "no".',
  getRound,
};
