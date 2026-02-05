import { Cloud, Droplets, Wind, Eye, Gauge, Thermometer } from 'lucide-react';
import { useWeather } from '../../context/WeatherContext';

const WeatherCard = () => {
  const { weather, unit, toggleUnit, convertTemp } = useWeather();

  if (!weather) return null;

  const { main, weather: weatherInfo, wind, visibility, name, sys } = weather;

  const getWeatherIcon = (iconCode) => {
    return `https://openweathermap.org/img/wn/${iconCode}@4x.png`;
  };

  const formatDate = () => {
    const date = new Date();
    return date.toLocaleDateString('es-ES', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const detailItems = [
    {
      icon: Droplets,
      label: 'Humedad',
      value: `${main.humidity}%`,
      color: 'text-blue-500 dark:text-blue-400'
    },
    {
      icon: Wind,
      label: 'Viento',
      value: `${wind.speed} km/h`,
      color: 'text-cyan-500 dark:text-cyan-400'
    },
    {
      icon: Gauge,
      label: 'Presión',
      value: `${main.pressure} hPa`,
      color: 'text-purple-500 dark:text-purple-400'
    },
    {
      icon: Eye,
      label: 'Visibilidad',
      value: `${(visibility / 1000).toFixed(1)} km`,
      color: 'text-indigo-500 dark:text-indigo-400'
    }
  ];

  return (
    <div className="relative animate-scale-in">
      <div className="absolute inset-0 bg-gradient-to-br from-primary-500/20 to-secondary-500/20 
                      dark:from-purple-500/20 dark:to-pink-500/20 rounded-3xl blur-3xl" />
      
      <div className="relative bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl 
                      rounded-3xl shadow-2xl border border-gray-200/50 dark:border-gray-700/50
                      overflow-hidden transition-all duration-300 hover:shadow-3xl
                      hover:shadow-primary-500/20 dark:hover:shadow-purple-500/20 p-8">
        
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
              {name}, {sys?.country}
            </h1>
            <p className="text-gray-600 dark:text-gray-400 capitalize">
              {formatDate()}
            </p>
          </div>
          
          <button
            onClick={toggleUnit}
            className="flex items-center gap-2 px-4 py-2 rounded-xl
                     bg-gray-100 dark:bg-gray-700/50
                     text-gray-700 dark:text-gray-300
                     hover:bg-gray-200 dark:hover:bg-gray-700
                     transition-all duration-300
                     border border-gray-300 dark:border-gray-600"
          >
            <Thermometer size={18} />
            <span className="font-semibold">°{unit}</span>
          </button>
        </div>

        <div className="flex items-center justify-between mt-8 mb-8">
          <div className="flex items-center gap-6">
            <img 
              src={getWeatherIcon(weatherInfo[0]?.icon)} 
              alt={weatherInfo[0]?.description}
              className="w-32 h-32 drop-shadow-2xl animate-float"
            />
            
            <div>
              <div className="text-7xl font-bold text-gradient">
                {convertTemp(main.temp)}°
              </div>
              <div className="text-xl text-gray-600 dark:text-gray-400 capitalize mt-2">
                {weatherInfo[0]?.description}
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-500 mt-1">
                Sensación térmica: {convertTemp(main.feels_like)}°
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {detailItems.map((item, index) => (
            <div 
              key={index}
              className="group p-4 rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100
                       dark:from-gray-700/30 dark:to-gray-800/30
                       border border-gray-200 dark:border-gray-700
                       hover:scale-105 transform transition-all duration-300
                       hover:shadow-lg"
            >
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-xl bg-white dark:bg-gray-800 
                               shadow-md group-hover:shadow-lg transition-shadow ${item.color}`}>
                  <item.icon size={20} />
                </div>
                <div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    {item.label}
                  </div>
                  <div className="text-lg font-semibold text-gray-900 dark:text-white">
                    {item.value}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6">
          <div className="flex items-center justify-center gap-4 p-4 rounded-2xl
                        bg-gradient-to-r from-primary-50 to-secondary-50
                        dark:from-gray-700/30 dark:to-gray-800/30
                        border border-primary-100 dark:border-gray-700">
            <span className="text-gray-700 dark:text-gray-300 font-medium">
              Mín: {convertTemp(main.temp_min)}°
            </span>
            <span className="text-gray-400 dark:text-gray-600">•</span>
            <span className="text-gray-700 dark:text-gray-300 font-medium">
              Máx: {convertTemp(main.temp_max)}°
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;

