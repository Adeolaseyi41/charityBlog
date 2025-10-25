import Event from "../components/event";
import Footer from "../components/footer";
import Navbar from "../components/Navbar";
import Project from "../components/Project";
import Whatwedo from "../components/Whatwedo";

const WhatWeDo = () => {
    return (
        <div>
            <Navbar/>
            <Whatwedo/>
            <Project/>
            <Baner/>
            <Event/>
            <Footer/>
        </div>
      );
}
 
export default WhatWeDo;