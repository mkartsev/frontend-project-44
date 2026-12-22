import readlineSync from "readline-sync";

const ROUNDS_TO_WIN = 3;

const playGame = (game) => {
  console.log("Welcome to the Brain Games!");
  const name = readlineSync.question("May I have your name? ");
  console.log(`Hello, ${name}!`);
  console.log(game.rule);

  for (let round = 0; round < ROUNDS_TO_WIN; round += 1) {
    const [question, correctAnswer] = game.getRound();
    console.log(`Question: ${question}`);
    const answer = readlineSync.question("Your answer: ");

    if (answer !== String(correctAnswer)) {
      console.log(`'${answer}' is the wrong answer ;(. The correct answer was '${correctAnswer}'.`);
      console.log(`Let's try again, ${name}!`);
      return;
    }

    console.log("Correct!");
  }

  console.log(`Congratulations, ${name}!`);
};

export default playGame;
