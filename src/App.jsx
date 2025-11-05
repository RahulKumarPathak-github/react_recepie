import { useState } from 'react'

import './App.css'
import Home from './Componet/Home'
import {BrowserRouter  as Router ,Routes, Route} from 'react-router-dom'
import Recipi from './Componet/Recipi'
import Categriy from './Componet/Categriy'
import SahereElement from './Componet/SahereElement'

function App() {
  

  return (
    <>

    <Router>
        <Routes>
          <Route path='/' element={   <Home/>}/>
          <Route path='/:idMeal' element={   <Recipi/>}/>
          <Route path='/categry/:name' element={<Categriy/>}/>
          <Route path='/search/:searchTerm' element={<SahereElement/>}/>

        </Routes>
    </Router>
   

    </>
  )
}

export default App
