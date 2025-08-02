import React, { useEffect, useState } from "react";

const MealPlanner = () => {
  const [planner, setPlanner] = useState({});

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("planner")) || {};
    setPlanner(saved);
  }, []);

  const removeMeal = (day, idMeal) => {
    const updatedDayMeals = planner[day].filter(
      (meal) => meal.idMeal !== idMeal
    );
    const updatedPlanner = { ...planner, [day]: updatedDayMeals };
    setPlanner(updatedPlanner);
    localStorage.setItem("planner", JSON.stringify(updatedPlanner));
  };

  const days = [
    "monday",
    "tuesday", 
    "wednesday",
    "thursday",
    "friday",
    "saturday",
    "sunday",
  ];

  const formatDayName = (day) => {
    return day.charAt(0).toUpperCase() + day.slice(1);
  };

  return (
    <div className="px-4 pt-4 pb-20">
      <h2 className="text-3xl font-bold text-center mb-6">
        <span className="gradient-text">📅 Weekly Meal Planner</span>
      </h2>

      <div className="grid gap-6 sm:grid-cols-2">
        {days.map((day) => (
          <div
            key={day}
            className="planner-card p-6 text-white"
          >
            <h3 className="text-xl font-semibold mb-4 gradient-text">{formatDayName(day)}</h3>
            {planner[day]?.length > 0 ? (
              planner[day].map((meal) => (
                <div
                  key={meal.idMeal}
                  className="meal-item flex items-center justify-between p-3 mb-3"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={meal.strMealThumb}
                      alt={meal.strMeal}
                      className="w-12 h-12 rounded-lg object-cover shadow-md"
                    />
                    <span className="text-sm font-medium text-white/90">{meal.strMeal}</span>
                  </div>
                  <button
                    onClick={() => removeMeal(day, meal.idMeal)}
                    className="glass-btn px-3 py-1 text-xs hover:bg-red-500/20"
                  >
                    ✖
                  </button>
                </div>
              ))
            ) : (
              <div className="text-center py-8">
                <div className="text-3xl mb-2">🍽️</div>
                <p className="text-white/60 text-sm">No meals planned yet</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default MealPlanner;
