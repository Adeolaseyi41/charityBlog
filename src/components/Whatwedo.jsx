import { PiBuildingApartmentLight } from "react-icons/pi";

import { FaHandHoldingMedical } from "react-icons/fa6";
import { GiZigzagHieroglyph } from "react-icons/gi";
import { FaCat } from "react-icons/fa";

const Whatwedo = () => {
  return (
    <div className="bg-[#fcedc6]  gap-9  align-middle ">
      <h3>
        {" "}
        <span className="inline-block bg-slate-700 w-10 h-1"></span> What We do
      </h3>
      <div className="flex flex-col gap-5">
        <h2 className="text-4xl w-110 font-bold text-[#1B426D]">
          Some services we provide for our children
        </h2>

        <span className="text-xs w-110">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
          varius enim in eros elementum tristique..
        </span>
        <div className="px-2.5 w-md p-8 py-9 gap-10">
          <div className=" gap-10  ">
            <div className="flex flex-row gap-2 items-center">
              <PiBuildingApartmentLight className="bg-black text-white text-base justify-items-center" />{" "}
              <h4 className="flex flex-row font-bold gap-2 justify-items-center ">
                Family support
              </h4>
            </div>
            <p className="text-xs">
              Lorem ipsum dolor sit, amet consectetur adipisicing elit.
              Accusamus qui a sed exercitationem debitis molestias excepturi
              cumque aut. Quae, quidem officia.
            </p>
          </div>
          <div className="py-9">
            <div className="flex flex-row gap-2 items-center">
              <FaHandHoldingMedical className="bg-black text-white text-base justify-items-center" />
              <h4 className="flex flex-row py-2 font-bold gap-2 justify-items-center">
                Health benefits
              </h4>
            </div>
            <p className="text-xs">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Voluptates laboriosam quisquam est maxime esse! Aspernatur hic
              veniam eius saepe atque, voluptates expedita at officia suscipit
              sit eos quasi
            </p>
          </div>
          <div className="py-9">
            <div className="flex flex-row gap-2 items-center">
              <GiZigzagHieroglyph className="bg-black text-white text-base justify-items-center" />
              <h4 className="flex flex-row font-bold gap-2 justify-items-center">
                Scholarships
              </h4>
            </div>
            <span className="text-xs">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quo
              repudiandae autem adipisci, eveniet accusamus debitis beatae ullam
              laboriosam repellendus dignissimos. Eos.
            </span>
          </div>
          <div className="py-2">
            <div className="flex flex-row gap-2 items-center">
              <FaCat className="bg-black text-white text-base justify-items-center" />
              <h4 className="flex flex-row font-bold gap-2 justify-items-center">
                Therapy
              </h4>
            </div>
            <span className="text-xs">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Laborum
              incidunt autem praesentium eum esse, impedit minima pariatur amet
              consequuntur ipsam mollitia cumque recusandae fugit tenetur veniam
              sequi dicta deserunt quibusdam.
            </span>
          </div>
        </div>
      </div>

      <div className="relative left-150 bottom-180">
        <img
          src="public/unsplash_SBIak0pKUIE.png"
          alt=""
          className="h-145 p-6"
        />
      </div>
    </div>
  );
};
export default Whatwedo;
