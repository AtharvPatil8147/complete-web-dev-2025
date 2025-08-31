import { useDispatch, useSelector } from 'react-redux'
import './App.css'
import { increment,decrement,reset, incrementByAmount } from './features/counter/counterSlice';
import { useState } from 'react';

function App() {
  const [amount,setAmount] = useState(0);
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();
  
  function handleIncrementClick() {
      dispatch(increment());
  }

  function handleDecrementClick() {
      dispatch(decrement());
  }

  function handleResetClick() {
      dispatch(reset());
  }

  function handleAmountChange(e) {
    setAmount(e.target.value)
  }

  function handleIncrementByAmountClick() {
    dispatch(incrementByAmount(amount))
  }

  return (
    <>
      <div className='container'>
        <button onClick={handleIncrementClick}> + </button>
        <p>Count: {count} </p>
        <button onClick={handleDecrementClick}> - </button>
        <br /><br />
        <button onClick={handleResetClick}> reset </button>

        <br /><br />
        <input type="number" value={amount} placeholder='Enter amount'
        onChange={handleAmountChange}/>
        <br /><br />
        <button onClick={handleIncrementByAmountClick}> Increment by amount </button>
        <br /><br />
      </div>
    </>
  )
}

export default App
