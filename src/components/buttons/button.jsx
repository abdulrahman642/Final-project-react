import { Link } from "react-router-dom";

export default function ButtonAbout(){
    return(
        <Link to="/" className="btn btn-primary">Read More</Link>
    )
}

export  function Buttoncontact(){
    return(
        <Link to="/" className="btn btn-danger">Click More</Link>
    )
}

export  function Buttonblog(){
    return(
        <Link to="/" className="btn btn-danger">Read More</Link>
    )
}