import React, { useState } from "react";
import History from "./History";

function Calculator() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);
  const [memory, setMemory] = useState(0);

  // Button click
  const handleClick = (value) => {
    setInput(input + value);
  };

  // Clear
  const clearInput = () => setInput("");

  // Calculate
  const calculateResult = () => {
    try {
      const result = eval(input);
      setHistory([
        `${input} = ${result}`,
        ...history
      ]);
      setInput(result.toString());
    } catch {
      setInput("Error");
    }
  };

  // Scientific functions
  const squareRoot = () => {
    setInput(Math.sqrt(input).toString());
  };

  const percentage = () => {
    setInput((input / 100).toString());
  };

  // Memory functions
  const memoryAdd = () =>
    setMemory(memory + Number(input));

  const memorySubtract = () =>
    setMemory(memory - Number(input));

  const memoryRecall = () =>
    setInput(memory.toString());

  const memoryClear = () => setMemory(0);

  return (
    <div className="calc-container">
      {/* Calculator */}
      <div className="calculator">
        <input
          className="display"
          value={input}
          readOnly
        />

        <div className="buttons">
          {/* Memory */}
          <button onClick={memoryClear}>
            MC
          </button>
          <button onClick={memoryRecall}>
            MR
          </button>
          <button onClick={memoryAdd}>
            M+
          </button>
          <button onClick={memorySubtract}>
            M-
          </button>

          {/* Scientific */}
          <button onClick={squareRoot}>
            √
          </button>
          <button onClick={percentage}>
            %
          </button>
          <button onClick={clearInput}>
            C
          </button>
          <button onClick={() => handleClick("/")}>
            /
          </button>

          {/* Numbers */}
          {[
            "7",
            "8",
            "9",
            "*",
            "4",
            "5",
            "6",
            "-",
            "1",
            "2",
            "3",
            "+",
            "0",
            "."
          ].map((btn) => (
            <button
              key={btn}
              onClick={() =>
                handleClick(btn)
              }
            >
              {btn}
            </button>
          ))}

          <button
            className="equals"
            onClick={calculateResult}
          >
            =
          </button>
        </div>
      </div>

      {/* History Panel */}
      <History history={history} />
    </div>
  );
}

export default Calculator;
