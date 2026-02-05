const API_KEY = import.meta.env.VITE_WEATHER_API_KEY || '';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

class WeatherService {
  async getWeatherByCity(city) {
    if (!API_KEY || API_KEY === 'demo' || API_KEY === '') {
      console.warn('⚠️ No hay API key configurada. Usando datos de demostración.');
      console.log('💡 Para obtener datos reales, consigue una API key gratuita en: https://openweathermap.org/api');
      throw new Error('NO_API_KEY');
    }

    try {
      const response = await fetch(
        `${BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=metric&lang=es`
      );
      
      if (!response.ok) {
        if (response.status === 401) {
          throw new Error('API_KEY_INVALID');
        }
        throw new Error('Ciudad no encontrada');
      }
      
      return await response.json();
    } catch (error) {
      throw error;
    }
  }

  async getForecast(city) {
    if (!API_KEY || API_KEY === 'demo' || API_KEY === '') {
      throw new Error('NO_API_KEY');
    }

    try {
      const response = await fetch(
        `${BASE_URL}/forecast?q=${city}&appid=${API_KEY}&units=metric&lang=es`
      );
      
      if (!response.ok) {
        if (response.status === 401) {
          throw new Error('API_KEY_INVALID');
        }
        throw new Error('No se pudo obtener el pronóstico');
      }
      
      return await response.json();
    } catch (error) {
      throw error;
    }
  }

  async getWeatherByCoords(lat, lon) {
    if (!API_KEY || API_KEY === 'demo' || API_KEY === '') {
      throw new Error('NO_API_KEY');
    }

    try {
      const response = await fetch(
        `${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&lang=es`
      );
      
      if (!response.ok) {
        if (response.status === 401) {
          throw new Error('API_KEY_INVALID');
        }
        throw new Error('No se pudo obtener el clima');
      }
      
      return await response.json();
    } catch (error) {
      throw error;
    }
  }

  getMockWeather() {
    return {
      coord: { lon: -58.3816, lat: -34.6037 },
      weather: [{
        id: 800,
        main: 'Clear',
        description: 'cielo claro',
        icon: '01d'
      }],
      main: {
        temp: 28.5,
        feels_like: 30.2,
        temp_min: 26.1,
        temp_max: 31.0,
        pressure: 1013,
        humidity: 65
      },
      visibility: 10000,
      wind: { speed: 4.5, deg: 180 },
      clouds: { all: 10 },
      dt: 1706380800,
      sys: {
        country: 'AR',
        sunrise: 1706346000,
        sunset: 1706394000
      },
      name: 'Buenos Aires',
      cod: 200
    };
  }

  getMockForecast() {
    return {
      cod: '200',
      list: [
        {
          dt: 1706443200,
          main: { temp: 29.5, feels_like: 31.2, humidity: 60 },
          weather: [{ main: 'Clear', description: 'cielo claro', icon: '01d' }],
          dt_txt: '2026-01-28 12:00:00'
        },
        {
          dt: 1706529600,
          main: { temp: 27.8, feels_like: 29.5, humidity: 65 },
          weather: [{ main: 'Clouds', description: 'nubes dispersas', icon: '02d' }],
          dt_txt: '2026-01-29 12:00:00'
        },
        {
          dt: 1706616000,
          main: { temp: 26.2, feels_like: 27.8, humidity: 70 },
          weather: [{ main: 'Rain', description: 'lluvia ligera', icon: '10d' }],
          dt_txt: '2026-01-30 12:00:00'
        },
        {
          dt: 1706702400,
          main: { temp: 25.5, feels_like: 27.0, humidity: 68 },
          weather: [{ main: 'Clouds', description: 'muy nuboso', icon: '03d' }],
          dt_txt: '2026-01-31 12:00:00'
        },
        {
          dt: 1706788800,
          main: { temp: 28.0, feels_like: 29.8, humidity: 62 },
          weather: [{ main: 'Clear', description: 'cielo claro', icon: '01d' }],
          dt_txt: '2026-02-01 12:00:00'
        }
      ],
      city: { name: 'Buenos Aires', country: 'AR' }
    };
  }
}

export default new WeatherService();
