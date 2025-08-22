import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

export default function Productpagedetails(){
    const { id } = useParams();
    const [Products, setProducts] = useState("");
    useEffect(() => {
      fetch(`https://dummyjson.com/products/${id}`)
        .then(res => res.json())
        .then(data => setProducts(data));
    }, []);
    
    return(
        <>
        {
           Products ?(
  <div className="container mt-5">
    <div className="row">
        <Link to="/" >back to home</Link>
      <div className="col-md-6">
        <img src={Products.thumbnail} alt={Products.title} className="img-fluid" />
      </div>
      <div className="col-md-6">
        <h2>{Products.title}</h2>
        <p>{Products.description}</p>
        <p className="fw-bold text-success">${Products.price}</p>
        <span className="badge bg-primary">{Products.category}</span>
        <span className="badge bg-primary">Brand: {Products.brand}</span>
        <span className="badge bg-danger">Rating: {Products.rating}</span>
      </div>
    </div>
  </div>
           ) : (
            <p className="text-center text-danger fs-1">Loading ...</p>
           )       
}
        </>
    )
}