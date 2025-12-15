import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Footer from './Components/Footer/Footer'
import Header from './Components/Header/Header'
import Nav from './Components/Nav/Nav'

const App = () => {

  const [count, setCount] = useState(0)

  return (
    <>

      <div>
        <Nav />

        <Header  tital= "welcome To Header"/> 
        

        
        <Footer />
      </div>
      
    </>
  )
}

export default App
