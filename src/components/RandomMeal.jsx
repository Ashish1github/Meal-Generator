import React, { useEffect, useState } from "react";
import MealCard from "./MealCard";

const RandomMeal = () => {
  const [meal, setMeal] = useState(null);
  const [isDark, setIsDark] = useState(false);

  const fetchRandomMeal = async () => {
    const res = await fetch(
      "https://www.themealdb.com/api/json/v1/1/random.php"
    );
    const data = await res.json();
    setMeal(data.meals[0]);
  };

  const toggleDarkMode = () => {
    setIsDark(!isDark);
    if (!isDark) {
      // Switching to light mode
      document.body.classList.remove("dark-mode");
      document.body.classList.add("light-mode");
    } else {
      // Switching to dark mode
      document.body.classList.remove("light-mode");
      document.body.classList.add("dark-mode");
    }
  };

  const handleFavorite = (meal) => {
    const favorites = JSON.parse(localStorage.getItem("favorites")) || [];
    const exists = favorites.some((fav) => fav.idMeal === meal.idMeal);
    const updated = exists
      ? favorites.filter((fav) => fav.idMeal !== meal.idMeal)
      : [...favorites, meal];

    localStorage.setItem("favorites", JSON.stringify(updated));
    // Force re-render to update favorite status
    setMeal({ ...meal });
  };

  const handlePlanner = (meal) => {
    const dayInput = prompt("Which day? (Monday, Tuesday, etc)");
    if (!dayInput || !dayInput.trim()) return;
    
    const day = dayInput.trim().toLowerCase();

    const planner = JSON.parse(localStorage.getItem("planner")) || {};
    const updated = {
      ...planner,
      [day]: [...(planner[day] || []), meal],
    };
    localStorage.setItem("planner", JSON.stringify(updated));
    alert(`Added "${meal.strMeal}" to ${dayInput} in your meal planner!`);
  };

  const handleShare = async (meal) => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: meal.strMeal,
          text: `Check out this meal: ${meal.strMeal}`,
          url: meal.strSource || window.location.href,
        });
      } catch (err) {
        console.log("Sharing failed:", err);
      }
    } else {
      alert("Web Share API not supported.");
    }
  };

  useEffect(() => {
    fetchRandomMeal();
  }, []);

  return (
    <div className="p-4">
      <div className="flex justify-between mb-4">
        <h2 className="text-2xl font-bold gradient-text">🎲 Random Meal Discovery</h2>
        <button
          className="glass-btn px-4 py-2 text-sm"
          onClick={toggleDarkMode}
        >
          {isDark ? "☀️ Light" : "🌙 Dark"}
        </button>
      </div>

      {meal ? (
        <MealCard
          meal={meal}
          isFavorite={JSON.parse(localStorage.getItem("favorites") || "[]").some(fav => fav.idMeal === meal.idMeal)}
          onFavoriteToggle={() => handleFavorite(meal)}
          onAddToPlanner={() => handlePlanner(meal)}
          onShare={() => handleShare(meal)}
        />
      ) : (
        <div className="flex justify-center items-center py-12">
          <div className="loading-spinner"></div>
          <span className="ml-3 text-white/70 text-lg">Discovering your next meal...</span>
        </div>
      )}

      <button
        onClick={fetchRandomMeal}
        className="mt-8 glass-btn w-full py-4 text-lg font-semibold"
      >
        🎲 Discover Another Meal
      </button>
    </div>
  );
};

export default RandomMeal;
