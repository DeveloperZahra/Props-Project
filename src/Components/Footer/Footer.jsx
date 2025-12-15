import { useState } from "react";


const Footer=() => {
    const [footer , setfooter] = useState(0)
  return (
    <div>
     <h1> {footer}</h1> 

     <button onClick={()=> setfooter(footer + 1)}> Click Me </button>
     
    </div>
  );
}

export default Footer;
