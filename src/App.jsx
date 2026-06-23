import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import FocusInput from "./components/FocusInput";
import ClearFocus from './components/ClearFocus';
import ChangeBg from './components/ChangeBg';
import EvenOdd from './components/EvenOdd';
import Square from './components/Square';
import Factorial from './components/Factorial';
import ReverseString from './components/ReverseString';
import WordCount from './components/WordCount';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    {/* <h2>useRef TASK 1</h2>
      <FocusInput/>

    <br/>
    <h2>TASK 2</h2>  
    <ClearFocus/>

    <br/>
    <h2>TASK 3</h2>
    <ChangeBg/> */}
    
    {/* <EvenOdd/>
    <br/>

    <Square/>
            */}

    {/* <Factorial/>         */}


    {/* <ReverseString/> */}

    <WordCount/>
      
    </>
  )
}

export default App
