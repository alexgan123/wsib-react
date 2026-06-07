import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Button from './components/Button'

function App() {
  const [color1, setColor1] = useState('red')
  const [color2, setColor2] = useState('blue')
  

  return (
    <>
      <Button text='Button 1' color={color1} handleClick={() => setColor1('blue')}></Button>
      <Button text='Button 2' color={color2} handleClick={() => setColor2('red')}></Button>
    </>
  )
}

export default App
