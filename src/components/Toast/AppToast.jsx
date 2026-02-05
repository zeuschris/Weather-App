import { ToastContainer } from 'react-toastify';
import './AppToast.css';

const AppToast = () => {
  return (
    <ToastContainer
      position="bottom-right"
      autoClose={3000}
      hideProgressBar={false}
      newestOnTop
      closeOnClick
      rtl={false}
      pauseOnFocusLoss
      draggable
      pauseOnHover
      theme="colored"
      className="app-toast"
    />
  );
};

export default AppToast;
