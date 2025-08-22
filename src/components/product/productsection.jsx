import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Productsection() {
  const [Products, setProducts] = useState([]);
  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then(res => res.json())
      .then(data => setProducts(data.products));
  }, []);

  const handleproduct = (products)=>{
    const exitingCart = JSON.parse(localStorage.getItem("card")) || [];
    const foundProduct = exitingCart.find(item => item.id === products.id);
    if (foundProduct) {
      foundProduct.quantity += 1;
    } else {
      exitingCart.push({ ...products, quantity: 1 });
    }
    localStorage.setItem("card", JSON.stringify(exitingCart));
  }
  return (
    <>
      <div className="container mb-5">
        <h1 className="text-center mb-4">All Products</h1>
        {
          Products.length === 0 ? (
            <p className="text-center text-danger fs-1">Loading ...</p>
          ) : (
            <div className="row">
              {Products.map((pro) => (
                <div className="col-md-4 mb-4" key={pro.id}>
                  <div className="card h-100 shadow-sm border-0">
                    <img
                      src={pro.thumbnail}
                      className="card-img-top"
                      alt={pro.title}
                      style={{ height: "220px", objectFit: "cover", borderRadius: "0.5rem 0.5rem 0 0" }}
                    />
                    <div className="card-body d-flex flex-column">
                      <h5 className="card-title text-truncate fw-bold">{pro.title}</h5>
                      <p
                        className="card-text text-muted small mb-3"
                        style={{ flexGrow: 1 }}
                      >
                        {pro.description.length > 100
                          ? pro.description.slice(0, 100) + "..."
                          : pro.description}
                      </p>
                      <div className="d-flex flex-wrap gap-2 justify-content-center mb-3">
                        <span className="badge bg-primary text-capitalize">{pro.category}</span>
                        <span className="badge bg-success">${pro.price}</span>
                        <span className="badge bg-info text-dark">Brand: {pro.brand}</span>
                        <span className="badge bg-danger">⭐ {pro.rating}</span>
                      </div>
                      <div className="mt-auto">
                        <Link
                          to={`/productdetails/${pro.id}`}
                          className="btn btn-outline-primary w-100 mb-2"
                        >
                          Show Product
                        </Link>
                        <button onClick={() => handleproduct(pro)} className="btn btn-primary w-100">
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )
        }
      </div>
    </>
  );
}