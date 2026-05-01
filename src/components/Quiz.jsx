import { useState } from "react";
import questions from "../data";

const Quiz = () => {
  const [currentQuizIndex, setcurrentQuizIndex] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(
    questions[currentQuizIndex],
  );
  const [score, setScore] = useState(0);
  const [selections, setSelections] = useState([]);
  const [selectedOptionIndex, setselectedOptionIndex] = useState(null);
  const [message, setMessage] = useState("");

  const isLastQuestion = currentQuizIndex === questions.length - 1;

  const goToNextQustion = (currentQuizIndex) => {
    console.log("clicked", currentQuizIndex);
    const updatedIndex = currentQuizIndex + 1;
    console.log(updatedIndex);
    setcurrentQuizIndex(updatedIndex);
    setCurrentQuestion(questions[updatedIndex]);
    setselectedOptionIndex(null);
  };

  const selectAnswer = (values) => {
    const { questionIndex, answerIndex } = values;
    // evaluate
    console.log("values: ", values);
    const selectedQuestion = questions[questionIndex];
    console.log("selected quest:", selectedQuestion);
    if (selectedQuestion.answer === answerIndex) {
      setScore(score + 1);
      setMessage("Correct! "+selectedQuestion.feedback);
    } else {
      setMessage("Wrong! "+ selectedQuestion.feedback);
    }
    setSelections([
      ...selections,
      {
        values,
        isCorrect: selectedQuestion.answer === answerIndex
      },
    ]);
  };

  const submitQuiz = () => {
    console.log("clicked 2");
    alert(`Quiz done!! Score: ${score}/${questions.length}`)
  };

  console.log("question: ", currentQuestion);

  // console.log("quiz data: ", questions);
  return (
    <div>
      <h1 className="text-4xl">Quiz</h1>

      {/* question */}
      <div className="w-full max-w-140">
        <h2 className="text-lg font-semibold my-4 flex flex-wrap">
          <span>{currentQuizIndex + 1}.</span>
          {currentQuestion.q}
        </h2>

        {/* code */}
        <code lang="javascript">{currentQuestion.code}</code>

        <div className="space-y-4 mt-4">
          {currentQuestion?.options?.map((option, i) => (
            <button
              key={i}
              className={`block cursor-pointer rounded-md  w-full text-left p-2 px-4 ${selectedOptionIndex === i ? "bg-gray-600" : "bg-gray-200"}`}
              onClick={() => {
                setselectedOptionIndex(i);
                selectAnswer({
                  questionIndex: currentQuizIndex,
                  answerIndex: i,
                });
              }}
            >
              {option}
            </button>
          ))}
        </div>

        {message && <p className={`p-2 rounded-md border border-gray-200 my-3`}>{message}</p>}

        <div className="flex justify-between items-center my-4">
          {/* status */}
          {
            <p>
              {score} / {questions.length}
            </p>
          }
          <button
            onClick={() =>
              isLastQuestion ? submitQuiz() : goToNextQustion(currentQuizIndex)
            }
            className="block select-none cursor-pointer rounded-md bg-blue-600 hover:bg-blue-800 text-white w-fit text-left p-2"
          >
            {isLastQuestion ? "Submit" : "Next Question"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Quiz;
