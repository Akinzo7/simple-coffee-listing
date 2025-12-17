const CoffeeCard = ({ available,image, name, price, rating, votes, popular }) => {
   const starSrc = votes > 0 ? "/resources/Star_fill.svg" : "/resources/Star.svg";
   const votingSrc = votes === 0 ? 'No rating' :`(${votes} votes)`;

  //  const rating;
  
  return (
    <div className="flex flex-col gap-3 font-semibold">
      <div className=" overflow-hidden rounded-xl relative">
        <img src={image} alt={name} className="size-full" />
        {popular && (
          <p className="absolute z-50 top-2 left-2 px-4 text-[10px] py-1 bg-[#F6C768] text-[#302522] rounded-4xl">
            Popular
          </p>
        )}
      </div>
      <div className="flex justify-between">
        <h3 className="text-[16px]">{name}</h3>
        <p className="px-2 py-1 bg-[#BEE3CC] text-[#302522] text-[12px] rounded-[6px]">
          {price}
        </p>
      </div>
      <div className="flex justify-between text-sm">
        <div className="flex items-center gap-2">
         
          <img src= {starSrc} alt="rating star" /> <span>{rating}</span>{" "}
          <span className="text-[#6F757C] ">{votingSrc}</span>{" "}
          
          </div>
        {!available && <p className="text-[#ED735D]">Sold out</p>}
      </div>
    </div>
  );
};
export default CoffeeCard;
