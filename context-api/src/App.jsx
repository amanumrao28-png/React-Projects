import { useContext } from 'react'
import Button from './components/Button'
import Navbar from './components/Navbar'
import { ThemeDataContext } from './context/ThemeContext'

const App = () => {
  const [theme] = useContext(ThemeDataContext)

  return (
    <div className={theme}>
      <Navbar />
      <Button />
    </div>
  )
}

export default App