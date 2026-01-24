import './App.css'
import { SignupForm } from './components/SignupForm'
import { Home } from './components/Home'
import { Navbar } from './components/NavBar'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

function App() {
  return (
    <>
      <Router>
        <Navbar />
        <div className="app-content">
          <Routes>
            <Route path='/signup' element={<SignupForm />} />
            <Route path='/' element={<Home />} />
          </Routes>
        </div>
      </Router>
    </>
  )
}

export default App
