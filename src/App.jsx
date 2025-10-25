import Navbar from "./components/Navbar";
import Footer from "./components/footer";
import Homepage from "./pages/Homepage";
import { Route, Routes } from "react-router";
import AboutUs from "./Pages/AboutUs";
import WhatWedo from "./Pages/WhatWeDo";
import Media from "./Pages/Media";
import ContactUs from "./Pages/ContactUs";
import Donation from "./Pages/Donation";
import ProjectREadMore from "./Pages/ProjectReadMore";
import EventReadMore from "./Pages/EventReadMore";


const App = () => {
  return ( <div>
    <Navbar/>
    <Routes>
      <Route path="/" element={<Homepage/>}/>
      <Route path="/AboutUs" element={<AboutUs/>}/>
      <Route path="/ContactUs" element={<ContactUs/>}/>
      <Route path="/Donation" element={<Donation/>}/>
      <Route path="/EventReadMore" element={<EventReadMore/>}/>
      <Route path="/ProjectReadMore" element={<ProjectREadMore/>}/>
      <Route path="/Media" element={<Media/>}/>
      <Route path ="/WhatWeDo" element={<WhatWedo/>}/>
    </Routes>
    <Footer/>
  </div> );

}
 
export default App;