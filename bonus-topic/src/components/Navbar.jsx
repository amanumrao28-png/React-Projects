import React from 'react'

const Navbar = (props) => {
  function changetheme(){ if(props.theme === 'Dark') props.setTheme('Light')
  else
   props.setTheme('Dark')
  }

  return (
    <div className='flex gap-5'>
      <button onClick={changetheme} className='bg-indigo-800 text-white px-4 py-2 rounded-md active:scale-95 '>
        Change Theme
      </button>
    </div>
  )
}

export default Navbar