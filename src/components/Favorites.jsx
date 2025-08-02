import React, { useEffect, useState } from "react";
import MealCard from "./MealCard";

const Favorites = () => {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(saved);
  }, []);

  const toggleFavorite = (meal) => {
    const updated = favorites.filter((fav) => fav.idMeal !== meal.idMeal);
    localStorage.setItem("favorites", JSON.stringify(updated));
    setFavorites(updated);
  };

  const handleAddToPlanner = (meal) => {
    const planner = JSON.parse(localStorage.getItem("planner")) || {};
    const dayInput = prompt("Which day to add this meal to? (e.g., Monday, Tuesday, etc.)");
    if (dayInput && dayInput.trim()) {
      const day = dayInput.trim().toLowerCase();
      planner[day] = [...(planner[day] || []), meal];
      localStorage.setItem("planner", JSON.stringify(planner));
      alert(`Added "${meal.strMeal}" to ${dayInput} in your meal planner!`);
    }
  };

  const handleShare = async (meal) => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: meal.strMeal,
          text: `Check out this delicious meal: ${meal.strMeal}`,
          url: meal.strSource || window.location.href,
        });
      } catch (err) {
        console.log("Sharing failed:", err);
      }
    } else {
      // Fallback for browsers that don't support Web Share API
      const text = `Check out this delicious meal: ${meal.strMeal} - ${meal.strSource || window.location.href}`;
      navigator.clipboard.writeText(text).then(() => {
        alert("Meal details copied to clipboard!");
      }).catch(() => {
        alert("Unable to share. Please copy the URL manually.");
      });
    }
  };

  return (
    <div className="px-4 pt-4 pb-20">
      <h2 className="text-3xl font-bold text-center mb-6">
        <span className="gradient-text">❤️ Your Favorite Meals</span>
      </h2>

      {favorites.length === 0 ? (
        <div className="meal-card max-w-md mx-auto text-center">
          <div className="text-6xl mb-4">💔</div>
          <p className="text-white/70 text-lg mb-2">No favorites yet</p>
          <p className="text-white/50 text-sm">Start exploring meals and add your favorites!</p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {favorites.map((meal) => (
            <MealCard
              key={meal.idMeal}
              meal={meal}
              isFavorite={true}
              onFavoriteToggle={toggleFavorite}
              onAddToPlanner={handleAddToPlanner}
              onShare={handleShare}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Favorites;
