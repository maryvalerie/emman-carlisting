import { Link } from 'react-router-dom'
import { useState } from 'react'
import './CarsPage.css'

function CarsPage() {
  const [cars] = useState([
    {
      id: 1,
      name: 'Honda Civic',
      brand: 'Honda',
      year: 2023,
      price: '₱25,000,000',
      image: 'https://i.pinimg.com/1200x/f0/ae/cb/f0aecbe53189118c2e76a0a4a1e3767f.jpg',
      color: 'Blue',
      mileage: '5,000 km',
      transmission: 'Automatic'
    },
    {
      id: 2,
      name: 'Toyota Camry',
      brand: 'Toyota',
      year: 2023,
      price: '₱28,500,000',
      image: 'https://i.pinimg.com/736x/54/ee/cc/54eeccfaf335d759891cbd241990add9.jpg',
      color: 'White',
      mileage: '3,000 km',
      transmission: 'Automatic'
    },
    {
      id: 3,
      name: 'Ford Mustang',
      brand: 'Ford',
      year: 2022,
      price: '₱35,000,000',
      image: 'https://i.pinimg.com/1200x/74/c0/52/74c052a0f03f8bd1319f9f28f39be755.jpg',
      color: 'Red',
      mileage: '12,000 km',
      transmission: 'Manual'
    },
    {
      id: 4,
      name: 'BMW 3 Series',
      brand: 'BMW',
      year: 2023,
      price: '₱42,000,000',
      image: 'https://i.pinimg.com/1200x/86/ec/2f/86ec2f58d69bb8fc09b6f70b50e04b14.jpg',
      color: 'Black',
      mileage: '2,000 km',
      transmission: 'Automatic'
    },
    {
      id: 5,
      name: 'Volkswagen Golf',
      brand: 'Volkswagen',
      year: 2022,
      price: '₱22,000,000',
      image: 'https://i.pinimg.com/1200x/56/ca/d9/56cad9409f1d0393a789778239376216.jpg',
      color: 'Gray',
      mileage: '8,500 km',
      transmission: 'Automatic'
    },
    {
      id: 6,
      name: 'Mercedes-Benz C-Class',
      brand: 'Mercedes-Benz',
      year: 2023,
      price: '₱45,000,000',
      image: 'https://i.pinimg.com/736x/98/60/5f/98605f7bb663354c8f882fc39876fd43.jpg',
      color: 'Silver',
      mileage: '1,500 km',
      transmission: 'Automatic'
    }
  ])

  return (
    <div className="cars-page">
      <div className="cars-header">
        <h1>Available Cars</h1>
        <p>Choose from our wide selection of quality vehicles</p>
      </div>

      <div className="cars-container">
        <div className="cars-grid">
          {cars.map((car) => (
            <div key={car.id} className="car-card">
              <div className="car-image">
                <img src={car.image} alt={car.name} className="car-img" onError={(e) => {
                  e.target.style.display = 'none';
                }} />
              </div>
              <div className="car-info">
                <h2>{car.name}</h2>
                <p className="brand">{car.brand} - {car.year}</p>
                
                <div className="car-details">
                  <span>🎨 {car.color}</span>
                </div>

                <div className="price-section">
                  <span className="price">{car.price}</span>
                </div>

                <Link 
                  to={`/order/${car.id}`}
                  className="order-button"
                >
                  Order Now
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default CarsPage
