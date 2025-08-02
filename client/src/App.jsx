import { useState } from 'react'

import './App.css'
import { Home } from './pages/home'
import { Login } from './pages/login'
import { Register } from './pages/register'
import {BrowserRouter as Router, Routes, Route} from "react-router-dom"
import { Dashboard } from './pages/dashboard'
import { Showcontact } from './navcomp/showcontact'
import { Update } from './components/update'

function App() {
  const [count, setCount] = useState(0)
  const [id,setid] = useState("")
  return (
    <>
    <Router>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/home" element={<Home/>}/>
        <Route path="/register" element={<Register/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/dashboard" element={<Dashboard id={id} setid={setid}/>}/>
        <Route path="/show" element={<Showcontact  />} />
         <Route path="/update" element={<Update id={id} setid={setid}/>}/>
      
      </Routes>
    </Router>
          
    </>
  )
}

export default App
