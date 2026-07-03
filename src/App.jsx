import { StrictMode, useState } from 'react'
import { useEffect } from 'react'
import Screen from './components/screen.jsx'
import Button from './components/buttons.jsx'
import './styles/App.css'
import equation_maker, { calculate } from './components/logic.js';

function App() {

  const [expression, setExpression] = useState("0");
  const [result, setResult] = useState(0);
  const [justCalculated, setJustCalculated] = useState(false); 

  //For keyboard key
  useEffect(() => {
    function handleKeyDown(e) {
      const key = e.key;

      // Numbers
      if ("0123456789".includes(key)) {
        handleInput(key);
      }

      // Operators
      else if ("+-*/".includes(key)) {
        handleInput(key);
      }

      // Decimal
      else if (key === ".") {
        handleInput(".");
      }

      // Calculate
      else if (key === "Enter" || key === "=") {
        e.preventDefault(); // Prevent form submission
        handleEnter();
      }

      // Delete last character
      else if (key === "Backspace") {
        handleInput("X");
      }

      // Clear
      else if (key === "Escape") {
        handleInput("CE");
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [expression]);

  //Function for the display and result
  const handleInput = (char) => {
    if (char === "CE") {
      setExpression("0");
      setResult(0);
      setJustCalculated(false);
      return;
    }
    if (justCalculated) {
      setResult(0);           // reset result as soon as new input starts
      setJustCalculated(false);
    }
    setExpression(prev => equation_maker(prev, char));
  };

  const handleEnter = () => {
    const value = calculate(expression);
    if (value !== undefined) {
      setResult(value);
      setExpression("0"); // clear expression, ready for the next calculation
      setJustCalculated(true); 
    }
  };
  return (
    <div className='container'>
      <div className="app-header">
        <img src="../public/calculator.png"></img>
        <p className="app-title">Calculator</p>
      </div>
      <Screen expression={expression} result={result} />
      <Button onInput={(char) => handleInput(char)} onEnter={handleEnter} />
    </div>
  );
}

export default App;