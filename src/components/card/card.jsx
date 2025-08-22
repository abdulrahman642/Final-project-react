import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, X, ShoppingCart, Truck, Package } from 'lucide-react';

function Cart({ cartItems, onUpdateQuantity, onRemoveItem }) {
  const calculateSubtotal = (item) => {
    return item.price * item.quantity;
  };

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => total + calculateSubtotal(item), 0);
  };

  return (
    <div className="container mt-5">
      {cartItems.length === 0 ? (
        <p className="text-center">Your cart is empty</p>
      ) : (
        <table className="table table-striped">
          <thead>
            <tr>
              <th>Product</th>
              <th>Price</th>
              <th>Quantity</th>
              <th>Subtotal</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {cartItems.map((item) => (
              <tr key={item.id} className="align-middle">
                <td>
                  <div className="d-flex align-items-center gap-2">
                    <img
                      src={item.image || item.thumbnail}
                      width="50"
                      height="50"
                      className="rounded"
                      alt={item.name || item.title}
                    />
                    <span>{item.name || item.title}</span>
                  </div>
                </td>
                <td>${item.price.toFixed(2)}</td>
                <td>
                  <input
                    type="number"
                    value={item.quantity}
                    min="1"
                    className="form-control"
                    style={{ width: "70px" }}
                    onChange={(e) =>
                      onUpdateQuantity(item.id, parseInt(e.target.value) || 1)
                    }
                  />
                </td>
                <td>${calculateSubtotal(item).toFixed(2)}</td>
                <td>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => onRemoveItem(item.id)}
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {cartItems.length > 0 && (
        <div className="text-end mt-3">
          <h4>Total: ${calculateTotal().toFixed(2)}</h4>
        </div>
      )}
      <Link to="/checkout">
      <button className='btn btn-primary'>Checkout</button>
      </Link>
    </div>
  );
}

const ShoppingCartPage = () => {
  const [cartItems, setCartItems] = useState([]);

  
  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem("card")) || [];
    setCartItems(
      cart.length
        ? cart
        : [
            {
              id: 1,
              name: "Sophisticated Swagger Suit",
              price: 40.0,
              quantity: 4,
              image:
                "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=100&h=100&fit=crop&crop=face",
            },
            {
              id: 2,
              name: "Cozy Knit Cardigan Sweater",
              price: 56.0,
              quantity: 2,
              image:
                "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100&fit=crop&crop=face",
            },
            {
              id: 3,
              name: "Athletic Mesh Sports Leggings",
              price: 30.0,
              quantity: 1,
              image:
                "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face",
            },
            {
              id: 4,
              name: "Plaid Wool Winter Coat",
              price: 42.0,
              quantity: 4,
              image:
                "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
            },
            {
              id: 5,
              name: "Satin Wrap Party Blouse",
              price: 28.0,
              quantity: 1,
              image:
                "https://images.unsplash.com/photo-1494790108755-2616c041f8af?w=100&h=100&fit=crop&crop=face",
            },
            {
              id: 6,
              name: "Suede Ankle Booties Collection",
              price: 120.0,
              quantity: 1,
              image:
                "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
            },
          ]
    );
  }, []);

  
  useEffect(() => {
    localStorage.setItem("card", JSON.stringify(cartItems));
  }, [cartItems]);

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return;
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const removeItem = (id) => {
  setCartItems((prev) => {
    const updatedCart = prev.filter((item) => item.id !== id);
    localStorage.setItem("card", JSON.stringify(updatedCart));
    return updatedCart;
  });
};

  return (
    <>
      <Cart
        cartItems={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeItem}
      />
    </>
  );
};

export default ShoppingCartPage;
