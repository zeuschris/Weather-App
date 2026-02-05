import { useWeather } from '../../context/WeatherContext';

const Forecast = () => {
  const { forecast, convertTemp } = useWeather();

  if (!forecast?.list) return null;

  const dailyForecasts = forecast.list.filter((item, index) => index % 8 === 4).slice(0, 5);

  const getDayName = (dateString) => {
    const date = new Date(dateString);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (date.toDateString() === today.toDateString()) return 'Hoy';
    if (date.toDateString() === tomorrow.toDateString()) return 'Mañana';
    
    return date.toLocaleDateString('es-ES', { weekday: 'short' });
  };

  const getWeatherIcon = (iconCode) => {
    return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  };

  return (
    <div className="relative animate-slide-up">
      <div className="absolute inset-0 bg-gradient-to-br from-secondary-500/20 to-primary-500/20 
                      dark:from-pink-500/20 dark:to-purple-500/20 rounded-3xl blur-3xl" />
      
      <div className="relative bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl 
                      rounded-3xl shadow-2xl border border-gray-200/50 dark:border-gray-700/50
                      p-8 transition-all duration-300 hover:shadow-3xl
                      hover:shadow-secondary-500/20 dark:hover:shadow-pink-500/20">
        
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
          <span className="text-4xl">📅</span>
          Pronóstico de 5 días
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {dailyForecasts.map((day, index) => {
            const isToday = index === 0;
            
            return (
              <div 
                key={index}
                className={`group relative overflow-hidden rounded-2xl p-5
                          transition-all duration-300 transform hover:scale-105
                          ${isToday 
                            ? 'bg-gradient-to-br from-primary-500 to-secondary-500 dark:from-purple-500 dark:to-pink-500 text-white shadow-lg' 
                            : 'bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-700/50 dark:to-gray-800/50 border border-gray-200 dark:border-gray-700'
                          }
                          hover:shadow-xl`}
              >
                {isToday && (
                  <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent 
                                opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                )}
                
                <div className="relative z-10">
                  <div className={`text-sm font-semibold uppercase tracking-wide mb-3
                                ${isToday ? 'text-white' : 'text-primary-600 dark:text-purple-400'}`}>
                    {getDayName(day.dt_txt)}
                  </div>
                  
                  <img 
                    src={getWeatherIcon(day.weather[0]?.icon)} 
                    alt={day.weather[0]?.description}
                    className="w-20 h-20 mx-auto drop-shadow-lg group-hover:scale-110 transition-transform duration-300"
                  />
                  
                  <div className={`text-3xl font-bold text-center my-3
                                ${isToday ? 'text-white' : 'text-gray-900 dark:text-white'}`}>
                    {convertTemp(day.main.temp)}°
                  </div>
                  
                  <div className={`text-xs capitalize text-center mb-2
                                ${isToday ? 'text-white/90' : 'text-gray-600 dark:text-gray-400'}`}>
                    {day.weather[0]?.description}
                  </div>
                  
                  <div className="flex items-center justify-center gap-2 pt-2 border-t 
                                border-white/20 dark:border-gray-600">
                    <span className={`text-xs ${isToday ? 'text-white/80' : 'text-gray-500 dark:text-gray-400'}`}>
                      💧
                    </span>
                    <span className={`text-sm font-medium ${isToday ? 'text-white' : 'text-gray-700 dark:text-gray-300'}`}>
                      {day.main.humidity}%
                    </span>
                  </div>
                </div>

                {isToday && (
                  <div className="absolute inset-0 bg-gradient-to-r from-primary-400/0 via-white/30 to-primary-400/0
                                opacity-0 group-hover:opacity-100 transition-opacity duration-500
                                animate-shimmer" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Forecast;
