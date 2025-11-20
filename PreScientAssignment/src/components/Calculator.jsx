import { useState } from 'react'
import './Calculator.css'

function Calculator() {
  const [num1, setNum1] = useState('')
  const [num2, setNum2] = useState('')
  const [result, setResult] = useState('')

  const handleAdd = () => {
    if (num1 !== '' && num2 !== '') {
      setResult(parseFloat(num1) + parseFloat(num2))
    }
  }

  return (
    <div className="calculator">
      <h2>Assignment 1</h2>
      <div className="calculator-inputs">
        <div className="input-group">
          <label>Number 1:</label>
          <input
            type="number"
            value={num1}
            onChange={(e) => setNum1(e.target.value)}
            placeholder="Enter first number"
          />
        </div>
        <div className="input-group">
          <label>Number 2:</label>
          <input
            type="number"
            value={num2}
            onChange={(e) => setNum2(e.target.value)}
            placeholder="Enter second number"
          />
        </div>
      </div>
      <button onClick={handleAdd} className="add-btn">+</button>
      <div className="result-group">
        <label>Result:</label>
        <input
          type="text"
          value={result}
          readOnly
          placeholder="Result will appear here"
        />
      </div>
    </div>
  )
}

export default Calculator
