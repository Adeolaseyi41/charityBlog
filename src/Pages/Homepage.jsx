import Baner from "../components/Baner";
import Banner from "../components/Banner";
import Card from "../components/Card";
import Event from "../components/event";
import Project from "../components/Project";
import Whatwedo from "../components/Whatwedo";
import Home from "../components/Home";

const Homepage = () => {
    return ( 
        <>
            
            <Banner/>
            <Card/>
            <Whatwedo/>
            <Project/>
            <Home/>
            <Baner/>
            <Event/>

        </>
     );
}
 
export default Homepage;