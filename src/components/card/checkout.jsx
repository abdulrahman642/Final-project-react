import React, { useState } from 'react';
import { ChevronDown, ShoppingCart, ArrowLeft } from 'lucide-react';

const App = () => {
  const [currentPage, setCurrentPage] = useState('home');
  
  const navigateToCheckout = () => {
    setCurrentPage('checkout');
  };
  
  const navigateToHome = () => {
    setCurrentPage('home');
  };

  return (
    <>
      
      <link 
        href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.0/css/bootstrap.min.css" 
        rel="stylesheet" 
      />
      <div style={{backgroundColor: '#f8f9fa', minHeight: '100vh'}}>
        {currentPage === 'home' && <HomePage onCheckout={navigateToCheckout} />}
        {currentPage === 'checkout' && <CheckoutPage onBack={navigateToHome} />}
      </div>
    </>
  );
};


const HomePage = ({ onCheckout }) => {
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card shadow-sm">
            <div className="card-body p-4">
              <h1 className="card-title mb-4">
                <ShoppingCart className="me-2" size={32} />
                Your Shopping Cart
              </h1>
              
              
              <div className="row mb-4">
                <div className="col-12">
                  <div className="card border mb-3">
                    <div className="card-body">
                      <div className="row align-items-center">
                        <div className="col-auto">
                          <div 
                            className="d-flex align-items-center justify-content-center bg-primary bg-opacity-10 rounded"
                            style={{width: '60px', height: '60px'}}
                          >
                            <ShoppingCart className="text-primary" size={24} />
                          </div>
                        </div>
                        <div className="col">
                          <h6 className="mb-1">Sophisticated Swagger Suit</h6>
                          <small className="text-muted">Size: M, Color: Purple</small>
                        </div>
                        <div className="col-auto text-end">
                          <div className="fw-bold">$40.00</div>
                          <small className="text-muted">Qty: 1</small>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="card border">
                    <div className="card-body">
                      <div className="row align-items-center">
                        <div className="col-auto">
                          <div 
                            className="d-flex align-items-center justify-content-center bg-danger bg-opacity-10 rounded"
                            style={{width: '60px', height: '60px'}}
                          >
                            <ShoppingCart className="text-danger" size={24} />
                          </div>
                        </div>
                        <div className="col">
                          <h6 className="mb-1">Cozy Knit Cardigan Sweater</h6>
                          <small className="text-muted">Size: L, Color: Pink</small>
                        </div>
                        <div className="col-auto text-end">
                          <div className="fw-bold">$36.00</div>
                          <small className="text-muted">Qty: 1</small>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              
              <div className="border-top pt-4">
                <div className="d-flex justify-content-between mb-3">
                  <h5>Total: $76.00</h5>
                </div>
                
                
                <button
                  onClick={onCheckout}
                  className="btn btn-primary btn-lg w-100"
                >
                  Proceed to Checkout
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};


const CheckoutPage = ({ onBack }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    companyName: '',
    country: 'India',
    streetAddress: '',
    apartment: '',
    city: 'Kota',
    state: 'Rajasthan',
    zipCode: '',
    phone: '',
    email: '',
    orderNotes: '',
    createAccount: false,
    shipToDifferent: false,
    agreeTerms: false
  });

  const [paymentMethod, setPaymentMethod] = useState('');
  const [shippingMethod, setShippingMethod] = useState('free');
  const [showLogin, setShowLogin] = useState(false);
  const [showCoupon, setShowCoupon] = useState(false);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.agreeTerms) {
      alert('Please agree to the terms and conditions');
      return;
    }
    if (!paymentMethod) {
      alert('Please select a payment method');
      return;
    }
    console.log('Order submitted:', { formData, paymentMethod, shippingMethod });
    alert('Order placed successfully! 🎉');
  };

  const subtotal = 76;
  const shippingCost = shippingMethod === 'flat' ? 25.75 : 0;
  const total = subtotal + shippingCost;

  return (
    <div className="container py-4">
      
      <div className="mb-3">
        <button
          onClick={onBack}
          className="btn btn-outline-primary"
        >
          <ArrowLeft className="me-2" size={20} />
          Back to Cart
        </button>
      </div>

      <div className="row">
        
        <div className="col-lg-7 mb-4">
          <div className="card shadow-sm">
            <div className="card-body p-4">
              <h2 className="card-title mb-4">Billing details</h2>
              
              
              <div className="mb-4">
                <div 
                  className="card bg-light" 
                  style={{cursor: 'pointer'}}
                  onClick={() => setShowLogin(!showLogin)}
                >
                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-center">
                      <span className="text-muted">Returning customer? Click here to login</span>
                      <ChevronDown 
                        size={20} 
                        className={showLogin ? 'rotate-180' : ''}
                        style={{transition: 'transform 0.3s'}}
                      />
                    </div>
                  </div>
                </div>
                {showLogin && (
                  <div className="card mt-2">
                    <div className="card-body bg-primary bg-opacity-10">
                      <div className="mb-3">
                        <input type="email" className="form-control" placeholder="Email" />
                      </div>
                      <div className="mb-3">
                        <input type="password" className="form-control" placeholder="Password" />
                      </div>
                      <button className="btn btn-primary">Login</button>
                    </div>
                  </div>
                )}
              </div>

              
              <div className="mb-4">
                <div 
                  className="card bg-light"
                  style={{cursor: 'pointer'}}
                  onClick={() => setShowCoupon(!showCoupon)}
                >
                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-center">
                      <span className="text-muted">Have a coupon? Click here to enter your code</span>
                      <ChevronDown 
                        size={20} 
                        className={showCoupon ? 'rotate-180' : ''}
                        style={{transition: 'transform 0.3s'}}
                      />
                    </div>
                  </div>
                </div>
                {showCoupon && (
                  <div className="card mt-2">
                    <div className="card-body bg-success bg-opacity-10">
                      <div className="input-group">
                        <input type="text" className="form-control" placeholder="Coupon code" />
                        <button className="btn btn-success">Apply</button>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              
              <div>
                
                <div className="row mb-3">
                  <div className="col-md-6">
                    <label className="form-label">First Name *</label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      className="form-control"
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Last Name *</label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      className="form-control"
                      required
                    />
                  </div>
                </div>

                
                <div className="mb-3">
                  <label className="form-label">Company name (optional)</label>
                  <input
                    type="text"
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleInputChange}
                    className="form-control"
                  />
                </div>

                
                <div className="mb-3">
                  <label className="form-label">Country / Region *</label>
                  <select
                    name="country"
                    value={formData.country}
                    onChange={handleInputChange}
                    className="form-select"
                    required
                  >
                    <option value="India">India</option>
                    <option value="USA">USA</option>
                    <option value="UK">UK</option>
                    <option value="Egypt">Egypt</option>
                  </select>
                </div>

                
                <div className="mb-3">
                  <label className="form-label">Street address *</label>
                  <input
                    type="text"
                    name="streetAddress"
                    value={formData.streetAddress}
                    onChange={handleInputChange}
                    placeholder="House number and street name"
                    className="form-control mb-2"
                    required
                  />
                  <input
                    type="text"
                    name="apartment"
                    value={formData.apartment}
                    onChange={handleInputChange}
                    placeholder="Apartment, suite, unit, etc. (optional)"
                    className="form-control"
                  />
                </div>

                
                <div className="row mb-3">
                  <div className="col-md-6">
                    <label className="form-label">Town / City *</label>
                    <select
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      className="form-select"
                      required
                    >
                      <option value="Kota">Kota</option>
                      <option value="Jaipur">Jaipur</option>
                      <option value="Delhi">Delhi</option>
                      <option value="Cairo">Cairo</option>
                    </select>
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">State *</label>
                    <select
                      name="state"
                      value={formData.state}
                      onChange={handleInputChange}
                      className="form-select"
                      required
                    >
                      <option value="Rajasthan">Rajasthan</option>
                      <option value="Delhi">Delhi</option>
                      <option value="Maharashtra">Maharashtra</option>
                      <option value="Cairo">Cairo</option>
                    </select>
                  </div>
                </div>

                
                <div className="mb-3">
                  <label className="form-label">ZIP Code *</label>
                  <input
                    type="text"
                    name="zipCode"
                    value={formData.zipCode}
                    onChange={handleInputChange}
                    className="form-control"
                    required
                  />
                </div>

                
                <div className="mb-3">
                  <label className="form-label">Phone *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="form-control"
                    required
                  />
                </div>

                
                <div className="mb-3">
                  <label className="form-label">Email address *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="form-control"
                    required
                  />
                </div>

                
                <div className="mb-3">
                  <div className="form-check mb-2">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      name="createAccount"
                      checked={formData.createAccount}
                      onChange={handleInputChange}
                      id="createAccount"
                    />
                    <label className="form-check-label" htmlFor="createAccount">
                      Create an account?
                    </label>
                  </div>
                  <div className="form-check">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      name="shipToDifferent"
                      checked={formData.shipToDifferent}
                      onChange={handleInputChange}
                      id="shipToDifferent"
                    />
                    <label className="form-check-label" htmlFor="shipToDifferent">
                      Ship to a different address?
                    </label>
                  </div>
                </div>

                
                <div className="mb-3">
                  <label className="form-label">Order notes (optional)</label>
                  <textarea
                    name="orderNotes"
                    value={formData.orderNotes}
                    onChange={handleInputChange}
                    placeholder="Notes about your order, e.g. special notes for delivery."
                    rows={4}
                    className="form-control"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        
        <div className="col-lg-5">
          <div className="card shadow-sm position-sticky" style={{top: '2rem'}}>
            <div className="card-body p-4">
              <h2 className="card-title mb-4">Your Order</h2>
              
              
              <div className="mb-4">
                <div className="d-flex align-items-center mb-3">
                  <div 
                    className="d-flex align-items-center justify-content-center bg-primary bg-opacity-10 rounded me-3"
                    style={{width: '60px', height: '60px'}}
                  >
                    <ShoppingCart className="text-primary" size={24} />
                  </div>
                  <div className="flex-grow-1">
                    <h6 className="mb-0">Sophisticated Swagger Suit</h6>
                  </div>
                  <span className="fw-bold">$40.00</span>
                </div>
                
                <div className="d-flex align-items-center mb-3">
                  <div 
                    className="d-flex align-items-center justify-content-center bg-danger bg-opacity-10 rounded me-3"
                    style={{width: '60px', height: '60px'}}
                  >
                    <ShoppingCart className="text-danger" size={24} />
                  </div>
                  <div className="flex-grow-1">
                    <h6 className="mb-0">Cozy Knit Cardigan Sweater</h6>
                  </div>
                  <span className="fw-bold">$36.00</span>
                </div>
              </div>

              
              <div className="border-top pt-3 mb-3">
                <div className="d-flex justify-content-between">
                  <span className="text-muted">Subtotal</span>
                  <span className="fw-bold">${subtotal}</span>
                </div>
              </div>

              
              <div className="mb-4">
                <h5 className="mb-3">Shipping</h5>
                <div className="form-check mb-2">
                  <input
                    className="form-check-input"
                    type="radio"
                    name="shipping"
                    value="free"
                    checked={shippingMethod === 'free'}
                    onChange={(e) => setShippingMethod(e.target.value)}
                    id="freeShipping"
                  />
                  <label className="form-check-label" htmlFor="freeShipping">
                    Free shipping
                  </label>
                </div>
                <div className="form-check">
                  <input
                    className="form-check-input"
                    type="radio"
                    name="shipping"
                    value="flat"
                    checked={shippingMethod === 'flat'}
                    onChange={(e) => setShippingMethod(e.target.value)}
                    id="flatRate"
                  />
                  <label className="form-check-label d-flex justify-content-between w-100" htmlFor="flatRate">
                    <span>Flat Rate:</span>
                    <span>$25.75</span>
                  </label>
                </div>
              </div>

              
              <div className="border-top pt-3 mb-4">
                <div className="d-flex justify-content-between">
                  <h5>Total</h5>
                  <h5>${total.toFixed(2)}</h5>
                </div>
              </div>

              
              <div className="mb-4">
                <div className="form-check mb-3">
                  <input
                    className="form-check-input"
                    type="radio"
                    name="payment"
                    value="bank"
                    checked={paymentMethod === 'bank'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    id="bankTransfer"
                  />
                  <div className="form-check-label">
                    <div className="fw-medium">Direct bank transfer</div>
                    <small className="text-muted d-block mt-1">
                      Make your payment directly into our bank account. Please use your Order ID as the payment reference. Your order will not be shipped until the funds have cleared in our account.
                    </small>
                  </div>
                </div>
                
                <div className="form-check mb-3">
                  <input
                    className="form-check-input"
                    type="radio"
                    name="payment"
                    value="cod"
                    checked={paymentMethod === 'cod'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    id="cashOnDelivery"
                  />
                  <label className="form-check-label" htmlFor="cashOnDelivery">
                    Cash on delivery
                  </label>
                </div>
                
                <div className="form-check mb-3">
                  <input
                    className="form-check-input"
                    type="radio"
                    name="payment"
                    value="paypal"
                    checked={paymentMethod === 'paypal'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    id="paypal"
                  />
                  <label className="form-check-label d-flex align-items-center" htmlFor="paypal">
                    <span className="me-2">PayPal</span>
                    <div className="d-flex me-2">
                      <div 
                        className="bg-primary d-flex align-items-center justify-content-center me-1 rounded-1"
                        style={{width: '24px', height: '16px'}}
                      >
                        <span style={{fontSize: '8px', color: 'white', fontWeight: 'bold'}}>P</span>
                      </div>
                      <div className="bg-danger me-1 rounded-1" style={{width: '24px', height: '16px'}}></div>
                      <div className="bg-warning me-1 rounded-1" style={{width: '24px', height: '16px'}}></div>
                      <div className="bg-info rounded-1" style={{width: '24px', height: '16px'}}></div>
                    </div>
                    <a href="#" className="text-decoration-none small">What is PayPal?</a>
                  </label>
                </div>
              </div>

              
              <p className="small text-muted mb-3">
                Your personal data will be used to process your order, support your experience throughout this website, and for other purposes described in our{' '}
                <a href="#" className="text-decoration-none">privacy policy</a>.
              </p>

              
              <div className="form-check mb-4">
                <input
                  className="form-check-input"
                  type="checkbox"
                  name="agreeTerms"
                  checked={formData.agreeTerms}
                  onChange={handleInputChange}
                  id="agreeTerms"
                  required
                />
                <label className="form-check-label small" htmlFor="agreeTerms">
                  I have read and agree to the website terms and conditions
                </label>
              </div>

              
              <button
                type="button"
                onClick={handleSubmit}
                className="btn btn-dark btn-lg w-100"
              >
                PLACE ORDER
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;