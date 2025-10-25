const Baner = () => {
    return (
        <div className="p-5 relative">
            <img src ="public/unsplash_cVEOh_JJmEE (3).png" alt= "" className="object-fit"/>
            <div className="relative bottom-80 left-50">
                <h2 className="text-5xl font-bold w-245 text-white  text-center">You can contribute to provide a place for children with special needs </h2>
                <div className="flex gap-7 p-5 justisfy-items-center px-70">

                <button className="bg-yellow-200 w-30 h-9 text-xs">Join as a volunteer</button>
                <button className="bg-white w-20 text-xs text-center ">Donate</button>
                </div>
            </div>

        </div>

        
    );
}
 
export default Baner ;
