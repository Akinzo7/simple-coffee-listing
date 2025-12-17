import CoffeeCard from "./CoffeeCard";

const CoffeList = ({ coffeeData }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {coffeeData.map((coffee) => (
        <CoffeeCard key={coffee.id} {...coffee} />
      ))}
    </div>
  );
};
export default CoffeList;
