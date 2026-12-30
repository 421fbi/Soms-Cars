import { useState } from 'react'
import { Link } from 'react-router-dom'

function Add() {
  const [brand, setBrand] = useState('')
  const [model, setModel] = useState('')
  const [year, setYear] = useState('')

  const addCar = async (e) => {
    e.preventDefault()

    const response = await fetch('http://localhost:5000/cars', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        brand,
        model,
        year: Number(year)
      })
    })

    if (response.ok) {
      alert('Your car has been listed!')
      setBrand('')
      setModel('')
      setYear('')
    } else {
      alert('Something went wrong!')
    }
  }

  return (
    <div>
      <h1>Sell your car</h1>
      <h2>List your vehicle</h2>

      <form className="sell-form" onSubmit={addCar}>
        <input
          placeholder="Brand"
          value={brand}
          onChange={e => setBrand(e.target.value)}
          required
        />

        <input
          placeholder="Model"
          value={model}
          onChange={e => setModel(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Year"
          value={year}
          onChange={e => setYear(e.target.value)}
          required
        />

        <button type="submit">SELL CAR</button>
      </form>

      <Link to="/">Back to collection</Link>
    </div>
  )
}

export default Add