import { useState } from 'react'
import './App.css'

function App() {
  const [firstNumber, setFirstNumber] = useState('')
  const [symbol, setSymbol] = useState('')
  const [secondNumber, setSecondNumber] = useState('')

  function handleNumberClick(value) {
    if(!symbol) {
      setFirstNumber(prev => prev + value)
    } else {
      setSecondNumber(prev => prev + value)
    }
  }
  
  function handleSymbolClick(value) {
    if(firstNumber) {
      setSymbol(value)
    }
  }

   function handleEqual() {
    const a = Number(firstNumber)
    const b = Number(secondNumber)

    let result

      switch (symbol) {
        case '+':
          result = a + b
          break
        case '-':
          result = a - b
          break
        case '*':
          result = a * b
          break
        case '/':
          if (b === 0) {
            result = 'Error'
          } else {
            result = a / b
          }
          break
        default:
          return
      }
      setFirstNumber(String(result))
      setSymbol('')
      setSecondNumber('')
  }
  function handleDelete() {
    if (secondNumber) {
      setSecondNumber(prev => prev.slice(0, -1))
    } else if (symbol) {
      setSymbol('')
    } else if (firstNumber) {
      setFirstNumber(prev => prev.slice(0, -1))
    }
  }

  function handleClear() {
    setFirstNumber('')
    setSymbol('')
    setSecondNumber('')
  }
  return (
    <>
  <main>
    <div className ="total-result">
        <div className ="top-result">
          <div className ="first-number">{firstNumber}</div>
          <div className ="symbol">{symbol}</div>
        </div>

        <div className ="second-number">{secondNumber}</div>
    </div>

    <div className ="delete" onClick={handleDelete}>DEL</div>
    <div className ="clear" onClick={handleClear}>AC</div>
    <div className ="operand" onClick={() => handleNumberClick('7')}>7</div>
    <div className ="operand" onClick={() => handleNumberClick('8')}>8</div>
    <div className ="operand" onClick={() => handleNumberClick('9')}>9</div>
    <div className ="operand" onClick={() => handleSymbolClick('+')}>+</div>
    <div className ="operand" onClick={() => handleNumberClick('4')}>4</div>
    <div className ="operand" onClick={() => handleNumberClick('5')}>5</div>
    <div className ="operand" onClick={() => handleNumberClick('6')}>6</div>
    <div className ="operand" onClick={() => handleSymbolClick('-')}>-</div>
    <div className ="operand" onClick={() => handleNumberClick('1')}>1</div>
    <div className ="operand" onClick={() => handleNumberClick('2')}>2</div>
    <div className ="operand" onClick={() => handleNumberClick('3')}>3</div>
    <div className ="operand" onClick={() => handleSymbolClick('/')}>/</div>
    <div className ="operand" onClick={() => handleNumberClick('0')}>0</div>
    <div className ="operand" onClick={() => handleNumberClick('.')}>.</div>
    <div className ="operand" onClick={() => handleSymbolClick('*')}>*</div>
    <div className ="equal" onClick={handleEqual}>=</div>
  </main>
  <footer><small>&copy; Abdulkadir 2026</small></footer>
    </>
  )
}
export default App
