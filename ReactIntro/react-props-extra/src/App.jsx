
import { useState } from 'react'
import './App.css'
import Card from './components/Card'
import Button from './components/Button';

function App() {
  const [count,setCount] = useState(0);

  function handleClick() {
    setCount(count+1);
    console.log("Button clicked", count);
  }

  return (
    <>
      
      <Button handleClick={handleClick} text="Click me">
        <h3>Button Component</h3>
        <p>Count: {count}</p>
      </Button>



      {/* <Card name="Atharv">
        <h1> Card Componenet </h1>
        <p>This is a simple card component.</p>
        <p>Example of children</p>
      </Card>

      <Card children="This is another card with children prop">

      </Card> */}
    </>
  )
}

export default App
