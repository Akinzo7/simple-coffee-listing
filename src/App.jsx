import { useState, useEffect } from "react";
import "./App.css";
import CoffeList from "./components/CoffeList";
import Header from "./components/Header";
import FilterButton from "./components/FilterButton";

function App() {
  const [coffeeData, setCoffeeData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState("all");

  useEffect(() => {
    setIsLoading(true);
    fetch(
      "https://raw.githubusercontent.com/devchallenges-io/curriculum/refs/heads/main/4-frontend-libaries/challenges/group_1/data/simple-coffee-listing-data.json"
    )
      .then((response) => response.json())
      .then((data) => {
        setCoffeeData(data);
        setIsLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching coffee data:", error);
        setIsLoading(false);
      });
  }, []);

  const filteredCoffees =
    activeFilter === "all"
      ? coffeeData
      : coffeeData.filter((coffee) => coffee.available);

  const handleFilterChange = (filter) => {
  setActiveFilter(filter);
}

  return (
    <main
      
      className="bg-top  lg:bg-[url('/resources/bg-cafe.jpg')] bg-[url('/resources/bg-cafe-sm.jpg')] 
  md:bg-[url('/resources/bg-cafe-md.jpg')] [background-size:1200px_300px]   w-full bg-no-repeat min-h-screen flex items-center justify-center  text-center lg:[background-size:100%] lg:px-44 px-6 "
    >
      <div className="flex align-center justify-center flex-col lg:p-24 p-12  rounded-xl lg:my-38 my-19  bg-[#1B1D1F] overflow-hidden ">
        <Header />
        <FilterButton activeFilter={activeFilter} onFilterChange={handleFilterChange} />
        {isLoading ? (
          <p>Loading coffees...</p>
        ) : (
          <CoffeList coffeeData={filteredCoffees} />
        )}
      </div>
    </main>
  );
}

export default App;
