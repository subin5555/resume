
import { Route ,Routes } from 'react-router-dom'
import './App.css'
import Footer from './componentss/Footer'
import Header from './componentss/Header'
import LandingPage from './Pages/LandingPage'
import Resumegenerator from './Pages/Resumegenerator'
import Pagenotfound from './Pages/Pagenotfound'
import Form from './Pages/Form'
import History from './Pages/History'


function App() {


  return (
    <>
<Header/>
<Routes>
  <Route path='/' element={<LandingPage/>}></Route>
   <Route path='/resume' element={<Resumegenerator/>}></Route>
    <Route path='/form' element={<Form/>}></Route>
     <Route path='/history' element={<History/>}></Route>
      <Route path='/*' element={<Pagenotfound/>}></Route>
</Routes>
<Footer/>
    </>
  )
}

export default App
