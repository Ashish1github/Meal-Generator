import React, { useEffect, useState } from "react";
import MealCard from "./MealCard";

const SearchMeals = () => {
  const [query, setQuery] = useState("");
  const [meals, setMeals] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [category, setCategory] = useState("");
  const [area, setArea] = useState("");
  const [categories, setCategories] = useState([]);
  const [areas, setAreas] = useState([]);
  const [loading, setLoading] = useState(false);

  const [page, setPage] = useState(
    parseInt(localStorage.getItem("searchPage") || "1")
  );

  const mealsPerPage = 6;

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(saved);

    // Fetch categories and areas
    fetch("https://www.themealdb.com/api/json/v1/1/list.php?c=list")
      .then((res) => res.json())
      .then((data) => setCategories(data.meals.map((c) => c.strCategory)));

    fetch("https://www.themealdb.com/api/json/v1/1/list.php?a=list")
      .then((res) => res.json())
      .then((data) => setAreas(data.meals.map((a) => a.strArea)));
  }, []);

  const handleSearch = () => {
    if (!query) return;

    setLoading(true);
    fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`)
      .then((res) => res.json())
      .then((data) => {
        setMeals(data.meals || []);
        setPage(1);
        setLoading(false);
      });
  };

  const toggleFavorite = (meal) => {
    const isFav = favorites.some((fav) => fav.idMeal === meal.idMeal);
    const updated = isFav
      ? favorites.filter((fav) => fav.idMeal !== meal.idMeal)
      : [...favorites, meal];
    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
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

  const filteredMeals = meals.filter((meal) => {
    return (
      (!category || meal.strCategory === category) &&
      (!area || meal.strArea === area)
    );
  });

  const paginatedMeals = filteredMeals.slice(
    (page - 1) * mealsPerPage,
    page * mealsPerPage
  );

  const totalPages = Math.ceil(filteredMeals.length / mealsPerPage);

  useEffect(() => {
    localStorage.setItem("searchPage", page);
  }, [page]);

  return (
    <div className="px-4 pt-4 pb-20">
      <h2 className="text-3xl font-bold text-center mb-6 gradient-text">🔍 Search Meals</h2>

      {/* Search Input & Filters */}
      <div className="flex flex-wrap justify-center gap-4 mb-6">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search meals..."
          className="glass-input w-64"
        />
        <button onClick={handleSearch} className="glass-btn">
          🔍 Search
        </button>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="glass-select"
        >
          <option value="">All Categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <select
          value={area}
          onChange={(e) => setArea(e.target.value)}
          className="glass-select"
        >
          <option value="">All Areas</option>
          {areas.map((a) => (
            <option key={a} value={a}>
              {a}
            </option>
          ))}
        </select>
      </div>

      {/* Loading Spinner */}
      {loading && (
        <div className="flex justify-center items-center py-8">
          <div className="loading-spinner"></div>
          <span className="ml-3 text-white/70 text-lg">Loading delicious meals...</span>
        </div>
      )}

      {/* Meals */}
      {!loading && paginatedMeals.length > 0 && (
        <>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {paginatedMeals.map((meal) => (
              <MealCard
                key={meal.idMeal}
                meal={meal}
                isFavorite={favorites.some((fav) => fav.idMeal === meal.idMeal)}
                onFavoriteToggle={toggleFavorite}
                onAddToPlanner={handleAddToPlanner}
                onShare={handleShare}
              />
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center gap-3 mt-6">
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i}
                onClick={() => setPage(i + 1)}
                className={`glass-btn px-4 ${
                  page === i + 1 ? "bg-white/20 font-bold pulse-animation" : ""
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </>
      )}

      {!loading && !paginatedMeals.length && query && (
        <div className="text-center mt-8">
          <div className="meal-card max-w-md mx-auto">
            <p className="text-white/70 text-lg mb-2">😔 No meals found</p>
            <p className="text-white/50 text-sm">Try searching with different keywords</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchMeals;
