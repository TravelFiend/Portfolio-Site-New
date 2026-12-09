import { Workbox } from 'workbox-window';

export const SW_UPDATE_EVENT = 'sw-update-available';

const registerServiceWorker = () => {
  if (
    process.env.npm_lifecycle_event !== 'build' &&
    process.env.npm_lifecycle_event !== 'serve'
  ) {
    return;
  }

  if ('serviceWorker' in navigator) {
    const wb = new Workbox('sw.js');

    wb.addEventListener('installed', e => {
      if (e.isUpdate) {
        window.dispatchEvent(new CustomEvent(SW_UPDATE_EVENT));
      }
    });

    wb.register();
  }
};

export default registerServiceWorker;
