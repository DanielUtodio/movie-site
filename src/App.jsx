import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import SignUp from './components/SignUpForm'
import Login from './components/LoginForm'
import Landing from './pages/Landing'
import { HashRouter, Routes, Route } from 'react-router-dom'
function App() {
  const [count, setCount] = useState(0)

  return (
   <HashRouter>
    <Routes>
      <Route path='/' element={<Landing />} />
      <Route  path='/Login' element={<Login />} />
      <Route  path='/SignUp' element={<SignUp />} />
    </Routes>
   </HashRouter>
  )
}

export default App
