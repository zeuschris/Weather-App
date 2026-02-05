import { useCallback } from 'react';
import { toast } from 'react-toastify';
import { useWeather } from '../context/WeatherContext';
import weatherService from '../services/weatherService';

export const useWeatherData = () => {
  const { setWeather, setForecast, setLoading, setError } = useWeather();

  const fetchWeather = useCallback(async (city) => {
    setLoading(true);
    setError(null);
    
    try {
      const [weatherData, forecastData] = await Promise.all([
        weatherService.getWeatherByCity(city),
        weatherService.getForecast(city)
      ]);
      
      setWeather(weatherData);
      setForecast(forecastData);
      toast.success(`✅ Clima de ${city} cargado correctamente`);
    } catch (err) {
      console.warn('⚠️ Usando datos de demostración');
      setWeather(weatherService.getMockWeather());
      setForecast(weatherService.getMockForecast());
      
      if (err.message === 'NO_API_KEY' || err.message === 'API_KEY_INVALID') {
        toast.warning(
          '⚠️ Mostrando datos de demostración. Para clima real, configura tu API key en .env',
          { autoClose: 5000 }
        );
      } else {
        toast.info('📊 Mostrando datos de demostración para ' + city);
      }
    } finally {
      setLoading(false);
    }
  }, [setWeather, setForecast, setLoading, setError]);

  const fetchWeatherByLocation = useCallback(async () => {
    if (!navigator.geolocation) {
      toast.error('❌ Geolocalización no soportada en tu navegador');
      return;
    }

    setLoading(true);
    setError(null);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          const weatherData = await weatherService.getWeatherByCoords(latitude, longitude);
          const forecastData = await weatherService.getForecast(weatherData.name);
          
          setWeather(weatherData);
          setForecast(forecastData);
          toast.success(`✅ Clima de ${weatherData.name} cargado correctamente`);
        } catch (err) {
          setWeather(weatherService.getMockWeather());
          setForecast(weatherService.getMockForecast());
          toast.warning('⚠️ Mostrando datos de demostración. Configura tu API key para clima real', { autoClose: 5000 });
        } finally {
          setLoading(false);
        }
      },
      () => {
        toast.error('❌ No se pudo obtener tu ubicación');
        setWeather(weatherService.getMockWeather());
        setForecast(weatherService.getMockForecast());
        setLoading(false);
      }
    );
  }, [setWeather, setForecast, setLoading, setError]);

  return {
    fetchWeather,
    fetchWeatherByLocation
  };
};
