import { useParams, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import './OrderFormPage.css'

function OrderFormPage() {
  const { carId } = useParams()
  const navigate = useNavigate()
  
  const cars = {
    1: { name: 'Honda Civic', price: '₱25,000,000' },
    2: { name: 'Toyota Camry', price: '₱28,500,000' },
    3: { name: 'Ford Mustang', price: '₱35,000,000' },
    4: { name: 'BMW 3 Series', price: '₱42,000,000' },
    5: { name: 'Volkswagen Golf', price: '₱22,000,000' },
    6: { name: 'Mercedes-Benz C-Class', price: '₱45,000,000' }
  }

  const selectedCar = cars[carId]

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    zipCode: '',
    carModel: selectedCar?.name || '',
    purchaseDate: '',
    financing: 'cash',
    comments: ''
  })

  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Here you would typically send the data to a server
    console.log('Order submitted:', formData)
    setSubmitted(true)
    setTimeout(() => {
      navigate('/cars')
    }, 2000)
  }

  if (submitted) {
    return (
      <div className="order-success">
        <div className="success-content">
          <div className="success-icon">✓</div>
          <h1>Order Submitted Successfully!</h1>
          <p>Thank you for your order. We will contact you shortly.</p>
          <p>Redirecting to cars page...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="order-form-page">
      <div className="form-header">
        <h1>Order Form</h1>
        <p>Complete your vehicle purchase</p>
      </div>

      <div className="form-container">
        <div className="car-selection-box">
          <h3>Selected Vehicle</h3>
          <p className="selected-car">{selectedCar?.name}</p>
          <p className="car-price">{selectedCar?.price}</p>
        </div>

        <form onSubmit={handleSubmit} className="order-form">
          <fieldset>
            <legend>Personal Information</legend>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="firstName">First Name *</label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="lastName">Last Name *</label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="phone">Phone *</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
          </fieldset>

          <fieldset>
            <legend>Address Information</legend>
            <div className="form-group">
              <label htmlFor="address">Street Address *</label>
              <input
                type="text"
                id="address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="city">City *</label>
                <input
                  type="text"
                  id="city"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="zipCode">ZIP Code *</label>
                <input
                  type="text"
                  id="zipCode"
                  name="zipCode"
                  value={formData.zipCode}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
          </fieldset>

          <fieldset>
            <legend>Order Details</legend>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="purchaseDate">Preferred Purchase Date *</label>
                <input
                  type="date"
                  id="purchaseDate"
                  name="purchaseDate"
                  value={formData.purchaseDate}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="financing">Financing Option *</label>
                <select
                  id="financing"
                  name="financing"
                  value={formData.financing}
                  onChange={handleChange}
                >
                  <option value="cash">Cash Payment</option>
                  <option value="loan">Car Loan</option>
                  <option value="lease">Lease</option>
                  <option value="trade-in">Trade-in</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="comments">Additional Comments</label>
              <textarea
                id="comments"
                name="comments"
                value={formData.comments}
                onChange={handleChange}
                rows="4"
                placeholder="Any special requests or questions?"
              />
            </div>
          </fieldset>

          <div className="form-actions">
            <button type="submit" className="submit-button">
              Submit Order
            </button>
            <button 
              type="button" 
              className="cancel-button"
              onClick={() => navigate('/cars')}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default OrderFormPage
