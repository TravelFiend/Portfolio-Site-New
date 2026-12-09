import { createRoot } from 'react-dom/client';
import App from './App';
import registerServiceWorker from './serviceWorker/ServiceWorkerRegistration';

const container = document.getElementById('root');
const root =
  (module.hot && module.hot.data && module.hot.data.root) ||
  createRoot(container);

root.render(<App />);

registerServiceWorker();

if (module.hot) {
  module.hot.dispose(data => {
    data.root = root;
  });
  module.hot.accept();
}
