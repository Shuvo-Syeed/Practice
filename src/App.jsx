import { Route,Routes } from 'react-router'
import Home from './assets/components/Home'
import Contact from './assets/components/Contact'
import User from './assets/components/User'
import NavBar from './assets/components/NavBar'
import './App.css'

function App() {
  

  return (
    <>
      <NavBar/>
      <Routes>
        <Route path="/" element={<Home/>}></Route>
        <Route path="/User" element={<User/>}></Route>
        <Route path="/Contact" element={<Contact/>}></Route>
        
      </Routes>
    </>
  )
}

export default App
