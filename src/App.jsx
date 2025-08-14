
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Footer from './Components/Footer'
import Header from './Components/Header'
import LandingPage from './Pages/LandingPage'


function App() {

  return (
    <>
     <Header/>
     <Routes>
      <Route path='/' element = {<LandingPage/>}/>
     </Routes>
     <Footer/>
        
    </>
  )
}

export default App
