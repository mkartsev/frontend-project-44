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

const getRandomNumber = () => Math.floor(Math.random() * MAX_NUMBER) + MIN_NUMBER;

const getRound = () => {
  const left = getRandomNumber();
  const right = getRandomNumber();
  const operator = OPERATIONS[Math.floor(Math.random() * OPERATIONS.length)];
  const question = `${left} ${operator} ${right}`;

  return [question, calculate(left, operator, right)];
};

export default {
  rule: "What is the result of the expression?",
  getRound,
};
