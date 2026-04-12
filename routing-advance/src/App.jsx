import React from 'react'
import Navbar from './components/navbar'
import Navbar2 from './components/navbar2'
import Footer from './components/footer'
import Home from './pages/home'
import About from './pages/About'
import Courses from './pages/courses'
import Coursedetail from './pages/Coursedetail'
import Kids from './pages/kids'
import Product from './pages/product'
import Men from './pages/men'
import Women from './pages/women'
import {Routes,Route} from 'react-router-dom'

const App = () => {
  return (
    <div>
      <Navbar/>
      <Navbar2/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/courses' element={<Courses/>}/>
        <Route path='/courses/:courseId' element={<Coursedetail/>}/>
        <Route path='/product' element={<Product/>}>
             <Route path='kids' element={<Kids/>}/>
             <Route path='men' element={<Men/>}/>
             <Route path='women' element={<Women/>}/>
        </Route>
        <Route path='*' element={<h1>404 Not Found</h1>}/>
      </Routes>
      <Footer/>
    </div>
  )
}

export default App