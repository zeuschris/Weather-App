import Animated from '../Animated/Animated';
import './AppLayout.css';

const AppLayout = ({ header, content, footer, toasts }) => {
  return (
    <div className="app-shell">
      <Animated />
      {header}
      <main className="app-main">
        {content}
      </main>
      {footer}
      {toasts}
    </div>
  );
};

export default AppLayout;
