import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Portfolio from './pages/Portfolio'
import Footer from './components/Footer'
import Login from './pages/Login'
import Signup from './components/Signup'
import Dashbord from './pages/Dashbord'
import { Provider } from 'react-redux'
import { store } from './redux/store'

function App() {


  return (
    
    <BrowserRouter>
    <Provider store={store}>

      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path='/Dashboard' element={<Dashbord />} />
        <Route path="/login" element={<Login />} />
        <Route path="/SignUp" element={<Signup />} />
        <Route path="/portfolio" element={<Portfolio/>} />
      </Routes>


      <Footer />
    </Provider>
    </BrowserRouter>
  )
}

export default App
