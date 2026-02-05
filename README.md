# 🌦️ Weather Dashboard

[![React](https://img.shields.io/badge/React-19.0.0-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-6.0.5-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0.0-38BDF8?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com)
[![React Router](https://img.shields.io/badge/React_Router-7.1.1-CA4245?style=for-the-badge&logo=react-router&logoColor=white)](https://reactrouter.com)

Dashboard de clima moderno con React 19, Tailwind CSS 4 y OpenWeatherMap.

---

## 🖼️ Captura

![Weather Dashboard](public/weather-dashboard.webp)

---

## ✨ Características

- 🌤️ Clima en tiempo real con OpenWeatherMap API
- 🔍 Búsqueda de ciudades
- 📍 Geolocalización automática (opcional)
- 📊 Pronóstico de 5 días
- 🌡️ Cambio entre Celsius/Fahrenheit
- 🌗 Modo claro/oscuro con persistencia
- 📱 Diseño responsive
- 🧭 Indicadores y estados de carga

## 🧩 Stack

- React 19
- Vite 6
- Tailwind CSS 4
- React Router 7
- Lucide React
- React Toastify
- React Top Loading Bar

## 🧰 Requisitos

- Node.js 18+ recomendado
- API Key de OpenWeatherMap

## 🔧 Configuración

Crea un archivo `.env` en la raíz:

```bash
VITE_WEATHER_API_KEY=TU_API_KEY
```

## 📦 Instalación

```bash
npm install
npm run dev
```

## 🧪 Scripts

```bash
npm run dev      # Desarrollo
npm run build    # Producción
npm run preview  # Preview build
npm run lint     # Linting
```

## 🗂️ Estructura del Proyecto

```
weather-dashboard/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Animated/
│   │   ├── Footer/
│   │   ├── Forecast/
│   │   ├── Header/
│   │   ├── Layout/
│   │   ├── Loading/
│   │   ├── SearchBar/
│   │   ├── Toast/
│   │   └── WeatherCard/
│   ├── context/
│   │   ├── ThemeContext.jsx
│   │   └── WeatherContext.jsx
│   ├── hooks/
│   │   └── useWeatherData.js
│   ├── pages/
│   │   └── Home.jsx
│   ├── services/
│   │   └── weatherService.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 🚀 Despliegue

### Vercel
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Arrastra dist/ a Netlify
```

## 📝 Licencia

MIT License

## 👤 Autor

**Chris Montes**
- GitHub: https://github.com/zeuschris

---

Si te gusta el proyecto, ¡una estrella ayuda mucho!
