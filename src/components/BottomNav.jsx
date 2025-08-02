import React from 'react';
import { NavLink } from 'react-router-dom';

const BottomNav = () => {
  const navItems = [
    { label: 'Home', to: '/', icon: '🍽️' },
    { label: 'Search', to: '/search', icon: '🔍' },
    { label: 'Favorites', to: '/favorites', icon: '❤️' },
    { label: 'Planner', to: '/planner', icon: '📅' },
  ];

  const handleNavClick = (label) => {
    console.log(`Navigating to: ${label}`);
  };

  return (
    <nav className="fixed bottom-0 left-0 w-full nav-glass z-50">
      <div className="flex justify-around p-2 text-sm">
        {navItems.map(({ label, to, icon }) => (
          <NavLink
            key={label}
            to={to}
            onClick={() => handleNavClick(label)}
            className={({ isActive }) =>
              `flex flex-col items-center px-2 py-1 transition-all duration-300 cursor-pointer ${
                isActive ? 'text-white transform scale-110' : 'text-white/60 hover:text-white/80'
              }`
            }
          >
            <span className="text-lg mb-1">{icon}</span>
            <span className="text-xs font-medium">{label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
};

export default BottomNav;
