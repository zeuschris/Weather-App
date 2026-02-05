import { useEffect } from 'react';
import { useWeather } from '../context/WeatherContext';
import { useWeatherData } from '../hooks/useWeatherData';
import SearchBar from '../components/SearchBar/SearchBar';
import WeatherCard from '../components/WeatherCard/WeatherCard';
import Forecast from '../components/Forecast/Forecast';
import Loading from '../components/Loading/Loading';

const Home = () => {
  const { weather, loading } = useWeather();
  const { fetchWeather } = useWeatherData();

  useEffect(() => {
    fetchWeather('Buenos Aires');
  }, []);

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      {/* Hero Section */}
      <div className="text-center mb-8 md:mb-12 animate-fade-in">
        <div className="flex items-center justify-center gap-4 mb-4">
          <h1 className="text-5xl md:text-7xl font-bold">
            <span className="text-gray-900 dark:text-gray-100">
              Weather Dashboard
            </span>
          </h1>
        </div>
        
        <p className="text-xl text-gray-600 dark:text-gray-200 font-light">
          Información meteorológica en tiempo real
        </p>
      </div>

      {/* Search Bar */}
      <div className="mb-8 md:mb-12">
        <SearchBar />
      </div>

      {/* Loading State */}
      {loading && <Loading />}

      {/* Weather Content */}
      {!loading && weather && (
        <div className="space-y-8">
          <WeatherCard />
          <Forecast />
        </div>
      )}
    </div>
  );
};

export default Home;
