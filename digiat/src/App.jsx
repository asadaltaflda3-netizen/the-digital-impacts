import { Route, Routes } from 'react-router-dom'


import './App.css'
import Home from './component/home/home'
import Services from './component/services/services'
import Navbar from './component/navbar/navbar'
import Portfolio from './component/portfolio/portfolio'
import About from './component/about/about'

function App() {

  return (
    <>
    <Navbar/>
    <Routes>
      
      <Route path='/' element={<Home/>}/>
      <Route path='/aboutus' element={<About/>}/>
      {/* <Route path='/work' element={}/> */}
      <Route path='/services' element={<Services/>}/>
      <Route path='/portfolio' element={<Portfolio/>}/>



    </Routes>

    </>
  )
}

export default App
