import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'
import Navigation from './components/Navigation'
import HomePage from './pages/HomePage'
import CarsPage from './pages/CarsPage'
import OrderFormPage from './pages/OrderFormPage'

function App() {
  return (
    <Router>
      <Navigation />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/cars" element={<CarsPage />} />
        <Route path="/order" element={<OrderFormPage />} />
        <Route path="/order/:carId" element={<OrderFormPage />} />
      </Routes>
    </Router>
  )
}

export default App
