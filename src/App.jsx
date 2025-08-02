import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import RandomMeal from "./components/RandomMeal";
import SearchMeals from "./components/SearchMeals";
import Favorites from "./components/Favorites";
import MealPlanner from "./components/MealPlanner";
import BottomNav from "./components/BottomNav";

const App = () => {
  console.log("App component rendered");
  
  return (
    <BrowserRouter>
      <div className="pb-16 min-h-screen">
        <Routes>
          <Route path="/" element={<RandomMeal />} />
          <Route path="/search" element={<SearchMeals />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/planner" element={<MealPlanner />} />
        </Routes>
        <BottomNav />
      </div>
    </BrowserRouter>
  );
};

export default App;
