import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import Home from './Pages/Home'
import About from './Pages/About'
import Contact from './Pages/Contact'
import Login from './Pages/Login'
import SignUp from './Pages/SignUp'
import Header from './Components/Header'
import Job from './Pages/Job'
import AddJob from './Pages/AddJob'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>

    
    <BrowserRouter>
    <Routes>
     
     <Route path="/" element={<Home/>}/>
     <Route path="/about" element={<About/>}/>
     <Route path="/contact" element={<Contact/>}/>
     <Route path="/login" element={<Login/>}/>
     <Route path="/signup" element ={<SignUp/>}/>
     <Route path="/job" element ={<Job/>}/>
     <Route path="/addjob" element={<AddJob />} />




    </Routes>
    
    
    
    
    </BrowserRouter>
    
    </>
  )
}

export default App
