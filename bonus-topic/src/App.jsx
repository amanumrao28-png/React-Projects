import React from 'react'
import Navbar from './components/Navbar'
import { useState } from 'react'

const App = () => {
  const [theme, setTheme] = useState('light')
  return (
    <div className='h-screen w-screen flex flex-col items-center justify-center gap-10'>
      <h1 className='text-lime-700 text-4xl font-bold '>This is {theme}</h1>
      <Navbar theme={theme} setTheme={setTheme}/>
      </div>
  )
}

export default App