import { FaRegPlayCircle } from "react-icons/fa";

const Card = () => {
  return (
    <div className="p-20 flex flex-col">
      <div className="flex flex-col gap-9">
        <div className="p-4  ">
          <span className="text-xs">
            {" "}
            <span className="inline-block bg-black h-0.5 w-10 text-center">
              {" "}
            </span>{" "}
            KNOW ABOUT US
          </span>
        </div>
        <div>
          <h3 className="text-4xl">
            We provide a place for <br />
            children with special needs
          </h3>
        </div>
        <div className="w-sm text-xs ">
          <span>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
            varius enim in eros elementum tristique.{" "}
          </span>
          <p className="relative py-3 w-96">
            ‍Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut
            commodo diam libero vitae erat. Aenean faucibus nibh et justo cursus
            id rutrum lorem imperdiet. Nunc ut sem vitae risus tristique
            posuere.
          </p>
          <button className="bg-yellow-600 text-black w-30 h-8 px-4 py-1 ">
            Learn more
          </button>
        </div>
      </div>
      <div className="relative left-180 bottom-70">
        <img src="public/BG.png" alt="" className="h-100" />
        <FaRegPlayCircle className="text-6xl text-white relative bottom-57 left-40" />
      </div>

      <div className=" flex flex-col relative bottom-70">
        <div className="flex items-center gap-3">
          <h4 className="text-lg font-medium ">OUR SUPPORTERS </h4>
          <span className="inline-block w-200 h-[2px] mr-2 bg-[#E5E5E5]"></span>
        </div>
        <div className="flex  w-2xl gap-9 ">
          <img src="Logo.png" alt="" />
          <img src="Logo (2).png" alt="" />
          <img src="Logo (3).png" alt="" />
          <img src="Logo (4).png" alt="" />
          <img src="Logo (5).png" alt="" />
          <img src="Logo (6).png" alt="" />
        </div>
      </div>
    </div>
  );
};

export default Card;
