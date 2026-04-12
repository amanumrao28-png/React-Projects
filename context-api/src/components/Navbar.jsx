import { useContext } from 'react'
import Nav2 from './Nav2'
import { ThemeDataContext } from '../context/ThemeContext'

const Navbar = () => {

    const [theme] = useContext(ThemeDataContext)
    return (
        <div className='navbar'>
            <h2>Sheryians</h2>
            <Nav2 />
        </div>
    )
}

export default Navbar