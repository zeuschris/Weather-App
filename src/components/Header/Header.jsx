import { Sun, Moon, Cloud } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { Link } from 'react-router-dom';

const Header = () => {
  const { theme, toggleTheme, isDark } = useTheme();

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-white/80 dark:bg-gray-900/80 border-b border-gray-200 dark:border-gray-800 transition-colors duration-300">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative">
              <Cloud 
                className="w-10 h-10 text-primary-600 dark:text-purple-400 
                         group-hover:scale-110 transition-transform duration-300" 
              />
              <div className="absolute inset-0 bg-primary-500/20 dark:bg-purple-500/20 
                            blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                Weather Dashboard
              </h1>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                Clima en tiempo real
              </p>
            </div>
          </Link>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="relative group p-3 rounded-2xl bg-gray-100 dark:bg-gray-800
                     hover:bg-gray-200 dark:hover:bg-gray-700
                     transition-all duration-300 transform hover:scale-110"
            aria-label="Cambiar tema"
          >
            <div className="relative w-6 h-6">
              <Sun 
                className={`absolute inset-0 text-yellow-500 transition-all duration-500 transform
                  ${isDark ? 'opacity-0 rotate-180 scale-0' : 'opacity-100 rotate-0 scale-100'}`}
                size={24}
              />
              <Moon 
                className={`absolute inset-0 text-purple-400 transition-all duration-500 transform
                  ${isDark ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-180 scale-0'}`}
                size={24}
              />
            </div>
            
            {/* Glow effect */}
            <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 
                          transition-opacity duration-300
                          bg-gradient-to-r from-yellow-400/20 to-purple-500/20 blur-xl -z-10" />
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Header;
