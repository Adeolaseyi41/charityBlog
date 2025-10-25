const Home = () => {
  return (
    <div className="bg-black h-100 w-7xl text-white gap-12">
      <div className="w-xl px-20 py-9">
        <h2 className="text-xl w-96">
          How we spend your 
          donations and where it goes
        </h2>
        <p className="text-xs font-normal">
          we understand that when you make a donation. you want to know exactly
          where your money is going and we pledge to be transparent.
        </p>
      </div>
      <ul className="flex flex-col px-10 ">
        <li className="">40% child care home</li>
        <li>35% cleanliness program</li>
        <li>10% helping people</li>
        <li>10% excursions</li>
        <li>5% feeding the poor</li>
      </ul>
      <div>
        <img
          src="public/Chart (1).png"
          alt=""
          className="relative left-150 bottom-83 w-50 object-contain"
        />
      </div>
    </div>
  );
};

export default Home;
