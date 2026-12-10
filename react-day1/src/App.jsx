import { useState } from 'react'
import reactLogo from './assets/icons.png';
import './App.css'
import Hello from './components/HelloWorld.jsx'
import Profile from './components/Profiles.jsx'
function App() {
  const [count, setCount] = useState(0)

  return (
    <> 
       <h1 className="h1">
        Hello world!
      </h1>
      <img src={reactLogo} className="logo react" alt="React logo" />
<Hello/>
<Profile/>
    </>
  )
}

export default App
