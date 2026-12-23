import getRandomInteger from "../utils.js";

const MIN_NUMBER = 1;
const MAX_NUMBER = 25;
const OPERATIONS = ["+", "-", "*"];

const calculate = (left, operator, right) => {
  switch (operator) {
    case "+":
      return left + right;
    case "-":
      return left - right;
    default:
      return left * right;
  }
};

const getRound = () => {
  const left = getRandomInteger(MIN_NUMBER, MAX_NUMBER);
  const right = getRandomInteger(MIN_NUMBER, MAX_NUMBER);
  const operator = OPERATIONS[getRandomInteger(0, OPERATIONS.length - 1)];
  const question = `${left} ${operator} ${right}`;

  return [question, calculate(left, operator, right)];
};

export default {
  rule: "What is the result of the expression?",
  getRound,
};
