import './App.css'
import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Add from './Add'
import Sell from './Sell'

function Home() {
  const [cars, setCars] = useState([])

  useEffect(() => {
    fetch('http://localhost:5000/cars')
      .then(response => response.json())
      .then(data => setCars(data))
      .catch(error => console.error(error))
  }, [])

  return (
    <div>
      <h1>Soms Cars</h1>
      <h2>Car collection</h2>

      <div className="actions">
        <Link className="sell-link" to="/add">ADD</Link>
        <Link className="sell-link" to="/sell">SELL</Link>
      </div>

      <div className="cars">
        {cars.map(car => (
          <div className="car" key={car.id}>
            <h3>{car.brand} {car.model}</h3>
            <p>Year: {car.year}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add" element={<Add />} />
        <Route path="/sell" element={<Sell />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App