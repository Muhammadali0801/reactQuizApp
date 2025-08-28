import React, { useEffect, useState } from "react";
import "./style.css";


function App() {
  const [ques, setQues] = useState([]);
  const [nextque, setNextQues] = useState(0);
  const [selectedOption, setSelectedOption] = useState("");
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  function getDataFromApi() {
    fetch("https://the-trivia-api.com/v2/questions")
      .then((data) => data.json())
      .then((dataConverted) => {
        const combineArray = dataConverted.map((question) => {
          const options = [
            ...question.incorrectAnswers,
            question.correctAnswer,
          ].sort(() => Math.random() - 0.5);
          return {
            question: question.question.text,
            options: options,
            correctAnswer: question.correctAnswer,
          };
        });

        setQues(combineArray);
      })
      .catch((err) => {
        console.log(err);
      });
  }



  useEffect(() => {
    getDataFromApi();
  }, []);


  function handleNext() {
    
    if (selectedOption) {
      if (selectedOption === ques[nextque].correctAnswer) {
        setScore(score + 1);
      }

      if (nextque < ques.length - 1) {
        setNextQues(nextque + 1);
        setSelectedOption(""); 
      } else {
        setIsFinished(true);
      }
    } else {
      alert("Please select an option before going next!");
    }
  }

  if (!ques.length) {
    return (
      <div className="quiz-container loader">
        <h1>Quiz App</h1>
        <img
          src="https://static.wixstatic.com/media/68315b_30dbad1140034a3da3c59278654e1655~mv2.gif"
          width="50px"
          alt="loader..."
        />
      </div>
    );
  }

  if (isFinished) {
    return (
      <div className="quiz-container result">
        <h1>Quiz Finished!</h1>
        <h2>
          Your Score: {score} / {ques.length}
        </h2>
      </div>
    );
  }

  return (
    <div className="quiz-container">
      <h1>Quiz App</h1>
      <div>
        <h3>{ques[nextque].question}</h3>
        <ul>
          {ques[nextque].options.map((option, i) => (
            <li key={i}>
              <label>
                <input
                  type="radio"
                  name="option"
                  value={option}
                  checked={selectedOption === option}
                  onChange={(e) => setSelectedOption(e.target.value)}
                />
                {option}
              </label>
            </li>
          ))}
        </ul>
        <button onClick={handleNext}>Next Question</button>
      </div>
    </div>
  );
}

export default App;
