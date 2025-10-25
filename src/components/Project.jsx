const Project = () => {
  return (
    <div className="p-10">
      <h3 className="text-sm p-4 font-bold px-12">
        {" "}
        <span className="inline-block h-0.5 w-10 bg-slate-600"></span> PROJECTS
        WE HAVE DONE
      </h3>
      <h2 className="w-2xl text-5xl p-2 px-15">
        we are creating a place where children with special needs can thrive
      </h2>
      <div className="flex flex-row p-9 gap-10">
        <div className="relative inline-block ">
          <img
            src="public/unsplash_cVEOh_JJmEE (2).png"
            alt=""
            className="w-69 h-70 "
          />
          <div className="absolute inset-0  flex flex-col gap-2 justify-center items-center  text-white ">
            <h3 className="text-xl font-bold mb-3 w-50 ">
              mission smile 1k: outdoor charity
            </h3>
            <p className="text-xs w-50 text-white ">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Suspendisse varius enim in eros.
            </p>
            <button className="bg-white text-xs text-black w-29 h-8 px-4 py-1 ">
              Learn more
            </button>
          </div>
        </div>

        <div className="relative inline-block">
          <img
            src="public/unsplash_iIGovKRty8g (1).png"
            alt=""
            className="h-69 w-70"
          />
          <div className="absolute inset-0  flex flex-col gap-2 justify-center items-center  text-white ">
            <h3 className="text-xl font-bold text-white mb-3 ">Weekly excursions</h3>
            <p className="text-xs w-50 text-white  ">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Suspendisse varius enim in eros.
            </p>
            <button className="bg-white text-black text-xs w-30 h-8 px-4 py-1">
              Learn more
            </button>
          </div>
        </div>
        <div className="relative inline-block">
          <img
            src="public/unsplash_1-aA2Fadydc.png"
            alt=""
            className="h-69 w-70"
          />
          <div className="absolute inset-0  flex flex-col gap-2 justify-center items-center  text-white ">
            <h3 className="text-xl font-bold text-white mb-3">
              Monthly public awareness
            </h3>
            <p className="text-xs w-50 text-white ">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Suspendisse varius enim in eros.
            </p>
            <button className="bg-white text-black text-xs  w- h-8 px-4 py-1">
              Learn more
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Project;
30;
