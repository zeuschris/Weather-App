import { useState } from 'react';
import { Search, MapPin, Loader2 } from 'lucide-react';
import { useWeather } from '../../context/WeatherContext';
import { useWeatherData } from '../../hooks/useWeatherData';

const SearchBar = () => {
  const [input, setInput] = useState('');
  const { loading } = useWeather();
  const { fetchWeather, fetchWeatherByLocation } = useWeatherData();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) {
      fetchWeather(input.trim());
      setInput('');
    }
  };

  return (
    <form 
      onSubmit={handleSubmit} 
      className="flex flex-col sm:flex-row gap-3 w-full max-w-4xl mx-auto animate-slide-down"
    >
      {/* Search Input */}
      <div className="relative flex-1 group">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-secondary-500 
                        rounded-2xl blur opacity-0 group-hover:opacity-75 
                        transition-opacity duration-300" />
        
        <div className="relative flex items-center">
          <Search 
            className="absolute left-4 text-gray-400 dark:text-gray-500 z-10 
                     group-focus-within:text-primary-500 dark:group-focus-within:text-purple-400
                     transition-colors duration-300" 
            size={20} 
          />
          <input
            type="text"
            placeholder="Buscar ciudad..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={loading}
            className="w-full pl-12 pr-4 py-4 rounded-2xl
                     bg-white dark:bg-gray-800 
                     border-2 border-gray-200 dark:border-gray-700
                     text-gray-900 dark:text-gray-100
                     placeholder:text-gray-400 dark:placeholder:text-gray-500
                     focus:outline-none focus:border-primary-500 dark:focus:border-purple-500
                     disabled:opacity-50 disabled:cursor-not-allowed
                     transition-all duration-300
                     shadow-lg hover:shadow-xl"
          />
        </div>
      </div>

      {/* Search Button */}
      <button
        type="submit"
        disabled={loading || !input.trim()}
        className="px-8 py-4 rounded-2xl font-semibold
                 bg-gradient-to-r from-primary-500 to-primary-600
                 dark:from-purple-500 dark:to-purple-600
                 text-white
                 hover:from-primary-600 hover:to-primary-700
                 dark:hover:from-purple-600 dark:hover:to-purple-700
                 disabled:opacity-50 disabled:cursor-not-allowed
                 transform hover:scale-105 active:scale-95
                 transition-all duration-300
                 shadow-lg hover:shadow-xl hover:shadow-primary-500/50 dark:hover:shadow-purple-500/50
                 flex items-center justify-center gap-2
                 min-w-[140px]"
      >
        {loading ? (
          <>
            <Loader2 className="animate-spin" size={20} />
            <span className="hidden sm:inline">Buscando...</span>
          </>
        ) : (
          <span>Buscar</span>
        )}
      </button>

      {/* Location Button */}
      <button
        type="button"
        onClick={fetchWeatherByLocation}
        disabled={loading}
        className="px-6 py-4 rounded-2xl font-semibold
                 bg-white dark:bg-gray-800
                 border-2 border-gray-200 dark:border-gray-700
                 text-primary-600 dark:text-purple-400
                 hover:bg-gray-50 dark:hover:bg-gray-700
                 hover:border-primary-500 dark:hover:border-purple-500
                 disabled:opacity-50 disabled:cursor-not-allowed
                 transform hover:scale-105 active:scale-95
                 transition-all duration-300
                 shadow-lg hover:shadow-xl
                 flex items-center justify-center gap-2"
        title="Usar mi ubicación"
      >
        <MapPin size={20} />
        <span className="hidden sm:inline">Mi Ubicación</span>
      </button>
    </form>
  );
};

export default SearchBar;
