const Header = () => {
  return (
    <header className="mx-auto text-center mb-7  max-w-125 ">
      <div className="relative ">
        <div className="relative z-10">   
        <h1 className="text-[32px] z-10 font-bold">Our Collection</h1>
        <p className="text-gray-400 text-center font-semibold text-[16px] mt-2 z-10">
          Introducing our Coffee Collection, a selection of unique coffees from
          different roast types and origins, expertly roasted in small batches
          and shipped fresh weekly.
        </p>
        </div>
        <img
          src="./resources/vector.svg"
          className="absolute lg:right-0 -right-32 top-[-50px]  "
        />
      </div>
    </header>
  );
};
export default Header;
