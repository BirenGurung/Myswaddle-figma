import { RouterProvider } from 'react-router';
import { router } from './routes';

export default function App() {
  return (
    <div id="mobile-app-wrapper">
      <div className="device-frame">
        <div className="power-button"></div>
        <div className="device-notch"></div>
        <div id="mobile-app-frame">
          <RouterProvider router={router} />
        </div>
      </div>
    </div>
  );
}