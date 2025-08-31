
import { useState } from 'react'
import './App.css'
import LogoutButton from './components/LogoutButton';
import LoginButton from './components/LoginButton';

function App() {
  const [isLoggedIn, setLoggedIn] = useState(false);

  // if(isLoggedIn) {
  //   return (
  //     <LogoutButton></LogoutButton>
  //   )
  // }
  // else {
  //   return (
  //     <LoginButton></LoginButton>
  //   )
  // }

  // return (
  //   <div>
  //     {isLoggedIn?<LogoutButton/>:<LoginButton/>}
  //   </div>
  // )

  // return (
  //   <div>
  //     {isLoggedIn && <LogoutButton/>}
  //     {!isLoggedIn && <LoginButton/>}
  //   </div>
  // )

}

export default App
