import React from 'react';

const MealCard = ({ meal, isFavorite, onFavoriteToggle, onAddToPlanner, onShare }) => {
  if (!meal) return null;

  return (
    <div className="meal-card max-w-sm mx-auto">
      <div className="relative mb-4">
        <img
          src={meal.strMealThumb}
          alt={meal.strMeal}
          className="meal-image w-full h-44 object-cover"
        />
        <button
          onClick={() => onFavoriteToggle(meal)}
          className="absolute top-2 right-2 glass-btn p-1 text-xs hover:scale-110 transition-transform"
        >
          {isFavorite ? '❤️' : '🤍'}
        </button>
      </div>

      <div className="space-y-2">
        <h3 className="text-lg font-bold text-white mb-1 line-clamp-2 leading-tight">
          {meal.strMeal}
        </h3>
        
        <div className="flex flex-wrap gap-1 text-xs">
          {meal.strCategory && (
            <span className="glass-btn px-2 py-1 text-xs rounded-full">
              🍽️ {meal.strCategory}
            </span>
          )}
          {meal.strArea && (
            <span className="glass-btn px-2 py-1 text-xs rounded-full">
              🌍 {meal.strArea}
            </span>
          )}
        </div>

        {meal.strInstructions && (
          <p className="text-white/70 text-xs line-clamp-1 leading-relaxed">
            {meal.strInstructions.length > 80 
              ? `${meal.strInstructions.substring(0, 80)}...`
              : meal.strInstructions
            }
          </p>
        )}

        <div className="flex gap-2 pt-1">
          <button
            onClick={() => onAddToPlanner(meal)}
            className="glass-btn flex-1 py-1.5 text-xs font-medium hover:bg-white/20 transition-all"
          >
            📅 Add to Planner
          </button>
          {onShare && (
            <button
              onClick={() => onShare(meal)}
              className="glass-btn px-2 py-1.5 text-xs hover:bg-white/20 transition-all"
            >
              📤
            </button>
          )}
        </div>

        {(meal.strSource || meal.strYoutube) && (
          <div className="flex gap-2 pt-1">
            {meal.strSource && (
              <a
                href={meal.strSource}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-btn flex-1 py-1.5 text-xs text-center hover:bg-white/20 transition-all"
              >
                🔗 Recipe
              </a>
            )}
            {meal.strYoutube && (
              <a
                href={meal.strYoutube}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-btn flex-1 py-1.5 text-xs text-center hover:bg-white/20 transition-all"
              >
                📺 Video
              </a>
            )}
          </div>
        )}

        {meal.strTags && (
          <a
            className="text-xs text-white/50 block text-center pt-1"
          >
            Tags: {meal.strTags}
          </a>
        )}
      </div>
    </div>
  );
};

export default MealCard;