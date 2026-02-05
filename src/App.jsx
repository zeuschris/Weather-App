import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoadingBar from 'react-top-loading-bar';
import { useRef } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { WeatherProvider } from './context/WeatherContext';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Home from './pages/Home';
import 'react-toastify/dist/ReactToastify.css';
import AppLayout from './components/Layout/AppLayout';
import AppToast from './components/Toast/AppToast';

function App() {
  const loadingBarRef = useRef(null);

  return (
    <ThemeProvider>
      <WeatherProvider>
        <Router>
          <LoadingBar color="#667eea" ref={loadingBarRef} />
          <AppLayout
            header={<Header />}
            content={
              <Routes>
                <Route path="/" element={<Home />} />
              </Routes>
            }
            footer={<Footer />}
            toasts={<AppToast />}
          />
        </Router>
      </WeatherProvider>
    </ThemeProvider>
  );
}

export default App;
