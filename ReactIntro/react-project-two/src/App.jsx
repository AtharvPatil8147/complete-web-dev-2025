import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import UserCard from './components/UserCard'

import profilePic from './assets/profilePic.jpg'
import profilePic2 from './assets/profilePic2.jpg'
import profilePic3 from './assets/profilePic3.jpg'

function App() {
  const [count, setCount] = useState(0)

  return (
    < div className='container'>
      <UserCard name="Virat" desc="desc1" pic={profilePic}></UserCard>
      <UserCard name="Dhoni" desc="desc2" pic={profilePic2}></UserCard>
      <UserCard name="Rohit" desc="desc3" pic={profilePic3}></UserCard>
    </div>
    
  )
}

export default App
