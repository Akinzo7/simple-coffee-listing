const FilterButton = ({ activeFilter, onFilterChange }) => {
  return (
    <div className="flex font-semibold gap-4 justify-center mb-10">
      <button
       className= {`py-[8px] px-3 rounded-lg ${
          activeFilter === 'all' 
            ? 'bg-[#6F757C] text-white' 
            : 'text-[#6F757C]'          
        }`}
        onClick={() => onFilterChange("all")}
      >
        All Product
      </button>
      <button
        className={`lg:py-2 py-1 lg:text-[16px] text-[12px] lg:px-3 px-2 rounded-lg ${
          activeFilter === 'available' 
            ? 'bg-[#6F757C] text-white' 
            : 'text-[#6F757C]'            
        }`}
        onClick={() => {
          onFilterChange("available");
        }}
      >
        Available Now
      </button>
    </div>
  );
};
export default FilterButton;
