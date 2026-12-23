import getRandomInteger from "../utils.js";

const PROGRESSION_LENGTH = 10;
const MIN_START = 1;
const MAX_START = 100;
const MIN_STEP = 1;
const MAX_STEP = 10;

const getElement = (start, index, step) => start + index * step;

const getRound = () => {
  const start = getRandomInteger(MIN_START, MAX_START);
  const step = getRandomInteger(MIN_STEP, MAX_STEP);
  const hiddenIndex = getRandomInteger(0, PROGRESSION_LENGTH - 1);
  const answer = getElement(start, hiddenIndex, step);
  const progression = Array.from({ length: PROGRESSION_LENGTH }, (_, index) => {
    if (index === hiddenIndex) {
      return "..";
    }

    return getElement(start, index, step);
  });

  return [progression.join(" "), answer];
};

export default {
  rule: "What number is missing in the progression?",
  getRound,
};
