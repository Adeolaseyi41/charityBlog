import { Link } from "react-router";

const Navbar = () => {
  return (
    <div className="flex  justify-between font-bold px-20 py-4 bg-white-400 text-xl gap-3">
      <h1 classname="text-xl font-semibold ">
        largerthan<span className="italic roboto ">i</span>
      </h1>
      <ul className="flex gap-6 text-lg justify-between font-200 font-medium decorator(#525560) ">
        <Link to="/">
          <li>Home</li>
        </Link>
        <Link to="AboutUs">
          <li>About Us</li>
        </Link>
        <a href="#WhatWeDo">
          <li>What We Do</li>
        </a>
        <a href="#Media">
          <li>Media</li>
        </a>
        <a href="#ContactUs">
          <li>Contact</li>
        </a>
      </ul>
      <a href="">
        <button className="bg-black text-white font-normal h-10 w-19 rounded">
          Donate
        </button>
      </a>
    </div>
  );
};

export default Navbar;
