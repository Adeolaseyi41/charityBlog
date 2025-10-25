const Footer = () => {
    return ( 
        <div className="bg-black text-white flex flex-row justify-between p-13">
            <h3>
                largerthan<span className="italic">i</span>
            </h3>
            <div>
                <h3>Home</h3>
                <ul className="text-xs content-between font-normal">
                    <li>About us</li>
                    <li>Team</li>
                    <li>What we do</li>
                    <li>Contact</li>
                </ul>
            </div>
            <div>
                <h3>More</h3>
                <ul className="text-xs content-between font-normal">
                    <li>Projects</li>
                    <li>Events</li>
                    <li>Donate</li>
                    <li>Blog</li>
                </ul>
            </div>
            <div>
                <h3>Connect</h3>
                <ul className="text-xs content-between font-normal">
                    <li>Facebook</li>
                    <li>Instagram</li>
                    <li>Twitter</li>
                    <li>Linkdin</li>
                </ul>
            </div>
            <div className="">
                <h3 className="text-xl w-50">Subscribe to get latest updates</h3>
                <input type="email" name="Email" id="" placeholder="your email" className="border-1  border-b-gray-800 text-xs w-50 h-10 p-2" />
                <button className="bg-white text-black font-normal text-sm rounded-sm w-20 h-10">Subscribe</button>
            </div>
        </div>
























);
}
 
export default Footer;
