import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

function Sell() {
  const [cars, setCars] = useState([])

  const loadCars = () => {
    fetch('http://localhost:5000/cars')
      .then(response => response.json())
      .then(data => setCars(data))
      .catch(error => console.error(error))
  }

  useEffect(() => {
    loadCars()
  }, [])

  const sellCar = async (id) => {
    const response = await fetch(`http://localhost:5000/cars/${id}`, {
      method: 'DELETE'
    })

    if (response.ok) {
      loadCars()
    } else {
      alert('Could not sell car!')
    }
  }

  return (
    <div>
      <h1>Sell a car</h1>
      <h2>Select a car to sell</h2>

      <div className="cars">
        {cars.map(car => (
          <div className="car" key={car.id}>
            <h3>{car.brand} {car.model}</h3>
            <p>Year: {car.year}</p>
            <button onClick={() => sellCar(car.id)}>
              SELL
            </button>
          </div>
        ))}
      </div>

      <Link to="/">Back to collection</Link>
    </div>
  )
}

export default Sell