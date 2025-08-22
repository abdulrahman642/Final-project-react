import Aboutsection from "./aboutus/aboutsection";
import Blog from "./blog/blog";
import Herosection from "./herosection/hero";
import Productsection from "./product/productsection";

export default function Homepagesections(){
    return(
        <>
        {/* <Herosection/> */}
        <Aboutsection/>
        <Blog/>
        <Productsection/>
        </>
    )
}