import { useEffect, useState } from 'react';
import { SW_UPDATE_EVENT } from '../serviceWorker/ServiceWorkerRegistration';

const UpdateBanner = () => {
  const [updateAvailable, setUpdateAvailable] = useState(false);

  useEffect(() => {
    const handleUpdate = () => setUpdateAvailable(true);

    window.addEventListener(SW_UPDATE_EVENT, handleUpdate);
    return () => window.removeEventListener(SW_UPDATE_EVENT, handleUpdate);
  }, []);

  if (!updateAvailable) {
    return null;
  }

  return (
    <div className="update-banner" role="status" aria-live="polite">
      <p className="update-banner__message">
        A new version of this site is available.
      </p>
      <div className="update-banner__actions">
        <button
          type="button"
          className="update-banner__button update-banner__button--primary"
          onClick={() => window.location.reload()}
        >
          Refresh
        </button>
        <button
          type="button"
          className="update-banner__button"
          onClick={() => setUpdateAvailable(false)}
        >
          Dismiss
        </button>
      </div>
    </div>
  );
};

export default UpdateBanner;
