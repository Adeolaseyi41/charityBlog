import { IoPlayCircleOutline } from "react-icons/io5";
const Banner = () => {
  return (
    <section>
      <img
        className="max-w[1440px] mx-auto bg-grey-499 h-[362] bg-cover bg-center object-contain relative "
        src="BG Image.png"
      />
      <div className="flex flex-column relative z-1 justify-center">
        <h3 className="font-bold text-shadow-xl lg:text-4xl text-3xl text-justify-center text-white absolute bottom-40 left-1/4  -translate-70 z-20">
          Inclusive care for <br />
          children with special <br />
          needs
        </h3>
        <button className="bg-white  text-xs font-normal h-9 w-20 rounded-sm absolute bottom-90 left-14">
          what we do
        </button>
        <p className="flex flex-row text-white absolute bottom-90 left-38">
          <IoPlayCircleOutline className="text-2xl" />
          Play video
        </p>
        <p className="absolute bottom-30 left-15 text-white text-lg">
          230 children under our care{" "}
          <span className="inline-block items-center w-[800px] h-[1px]  bg-white "></span>{" "}
          58 donations collected
        </p>
      </div>
    </section>
  );
};

export default Banner;
