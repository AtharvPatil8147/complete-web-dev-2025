import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './components/Card'

function App() {
  //create state
  //manage state
  //change state
  //sync in all children
  const [name,setName] = useState('');

  return (
    <>
      <Card title="Card1" name={name} setName={setName}>
      </Card>

      <p>Value of name in parent component: {name}</p>


      <Card title="Card2" name={name} setName={setName}>
      </Card>
    </>
  )
}

export default App
