import "../aboutus/aboutsection.css";
import ButtonAbout, { Buttoncontact } from "../buttons/button";
import imageabout from "../image/about2.webp";
import 'animate.css';
export default function Aboutsection(){
    return(
    <>
    <div className="container mt-4" style={{height:"100vh"}}>
        <h1 className="text-center" style={{color:"#9561fb"}}>About Us</h1>
        <div className="row" style={{marginTop:"120px"}}>
            <div className="col-md-3 animate__animated animate__backInLeft">
<img src={imageabout} alt=""  />
            </div>
            <div className="col-md-2"></div>
            <div className="col-md-7 animate__animated animate__backInRight text_tt">
                <h3 className="mb-4 fs-2">About Us</h3>
                <p style={{lineHeight:"26px",width:"89%"}}>Lorem Lorem ipsum dolor sit, amet consectetur adipisicing elit. Repellat, repudiandae. ipsum dolor sit amet consectetur adipisicing elit. Eius commodi doloremque minima officia laborum dolore mollitia inventore aperiam tenetur, quibusdam, deleniti placeat temporibus eum quasi sapiente ipsam asperiores obcaecati quaerat ipsum unde provident modi. Doloremque possimus dolorum tenetur incidunt dignissimos, corrupti aliquam sint tempore dolores ad adipisci suscipit commodi. Id consequuntur aperiam, laboriosam necessitatibus nostrum laudantium incidunt neque corrupti odio architecto veniam! Quibusdam a voluptatem alias cum doloribus optio nisi ratione ipsam, quia recusandae vel eos quaerat. Earum exercitationem eos porro tempora unde, cumque, perferendis perspiciatis odio in voluptates fugit omnis est ratione! Ea, dolore. Ipsum itaque obcaecati sed porro!</p>
                <ButtonAbout/>
            </div>
        </div>
    </div>
    </>
    )
}