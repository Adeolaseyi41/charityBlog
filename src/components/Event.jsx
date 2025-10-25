import { IoArrowForwardCircleOutline } from "react-icons/io5";

const Event = () => {
  return (
    <div>
      <div>
        <h1 className="text-2xl font-bold px-10">
          Our Events
          <span className="inline-block  bg-slate-500 w-200 h-0.5"></span>
        </h1>
      </div>
      <div className="flex flex-row gap-30 p-10">
        <div className="bg-[#F2C94c] flex w-100 h-30 rounded-2xl gap-3 p-7 py-4 relative left-10">
          <div>
            <span className="font-bold text-2xl">
              13 <p className="font-medium text-xs"> Apr</p>
            </span>
          </div>
          <div>
            <h4>
              Next Events
              <span className="inline-block bg-slate-950 w-9 h-0.5"></span>
            </h4>
            <p className="font-bold text-lg">
              A day with our wonderful children
            </p>
          </div>
          <div className="relative p-2 text-white left-5 text-4xl">
            <IoArrowForwardCircleOutline />
          </div>
        </div>
      
      <div className="bg-[#F2C94c] flex w-100 h-30 rounded-2xl gap-3 p-7">
        <div>
          <span className="font-bold text-2xl">
            
            25 <p className="font-medium text-xs">Apr</p>
          </span>
        </div>
        <div>
          <h3>
            Next Event
            <span className="inline-block bg-slate-950 w-9 h-0.5"></span>
          </h3>
          <p className="font-bold text-lg">
            Seminar: caring for children with autism
          </p>
        </div>
        <div className="relative p-2 text-white left-5 text-4xl">
          <IoArrowForwardCircleOutline />
        </div>
       </div>
      </div>
    </div>
  );
};

export default Event;
