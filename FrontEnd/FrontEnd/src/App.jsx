import './App.css'

function App() {
  const cars = [
    {
      id: 1,
      brand: 'BMW',
      model: 'M4',
      year: 2024
    },
    {
      id: 2,
      brand: 'Mercedes-Benz',
      model: 'C63 AMG',
      year: 2023
    },
    {
      id: 3,
      brand: 'Audi',
      model: 'RS7',
      year: 2024
    },
    {
      id: 4,
      brand: 'Ford',
      model: 'Mustang',
      year: 2025
    }
  ]

  return (
    <div>
      <h1>Soms Cars</h1>

      <h2>Car collection</h2>

      <div className="cars">
        {cars.map((car) => (
          <div className="car" key={car.id}>
            <h3>{car.brand} {car.model}</h3>
            <p>Year: {car.year}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App