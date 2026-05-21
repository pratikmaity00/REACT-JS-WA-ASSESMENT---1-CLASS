import React, { useState } from "react";

const arr = [
  {
    id: 1,
    question: "Which OOP principle is used to hide data from direct access?",
    options: ["Inheritance", "Polymorphism", "Encapsulation", "Abstraction"],
    answer: "Encapsulation",
  },
  {
    id: 2,
    question: "Which keyword is used to inherit a class in Java?",
    options: ["implements", "extends", "inherits", "super"],
    answer: "extends",
  },
  {
    id: 3,
    question: "What is method overriding in Java?",
    options: [
      "Creating multiple methods with same name in same class",
      "Changing variable values",
      "Redefining parent class method in child class",
      "Hiding data members",
    ],
    answer: "Redefining parent class method in child class",
  },
  {
    id: 4,
    question:
      "Which concept allows one interface to be used for different data types?",
    options: ["Encapsulation", "Abstraction", "Polymorphism", "Constructor"],
    answer: "Polymorphism",
  },
  {
    id: 5,
    question: "Which of the following cannot be instantiated directly?",
    options: ["Object", "Class", "Abstract Class", "Constructor"],
    answer: "Abstract Class",
  },
];

const Quiz = () => {
  let [index, setIndex] = useState(0);
  let [sel, setSel] = useState("");
  let [score, setScore] = useState(0);
  let [showScore, setShowScore] = useState(false);
  let handleQes = () => {
    if (sel === arr[index].answer) {
      setScore(s => score++);
    }

    setIndex(i => index++);
  };

  let handleSub = () => {
    if (sel === arr[index].answer) {
      setScore(s => score++);
    }
    setShowScore(true);
  };

  if (showScore) {
    return (
      <h1 className="text-3xl text-center mt-10">
        Your Score : {score} / {arr.length}
      </h1>
    );
  }
  return (
    <section>
      <div className="container">
        <h2 className="font-medium text-xl mb-4">{arr[index].question}</h2>
        {arr[index].options.map((items, i) => {
          return (
            <p
              key={i}
              onClick={() => setSel(items)}
              className={`space-y-2 text-lg mb-4 ${
                sel === items ? "text-green-300" : "text-gray-700"
              }`}
            >
              {items}
            </p>
          );
        })}

        {index < arr.length - 1 ? (
          <button
            onClick={handleQes}
            className="bg-indigo-200 px-4 py-2 rounded-sm"
          >
            Next
          </button>
        ) : (
          <button
            onClick={handleSub}
            className="bg-green-200 px-4 py-2 rounded-sm"
          >
            Submit
          </button>
        )}
      </div>
    </section>
  );
};

export default Quiz;
