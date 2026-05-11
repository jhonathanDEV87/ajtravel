import ReactDOM from 'react-dom/client';
import {
  BrowserRouter,
  Routes,
  Route,
} from 'react-router-dom';
import './index.css';

import App from './App';
import { DestinationDetails } from './components/DestinationDetails';

import { Login } from './pages/Login';
import { Register } from './pages/Register';



ReactDOM.createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/destination/:slug" element={<DestinationDetails />} />

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Opcional: Ruta para manejar errores 404 */}
      <Route path="*" element={<div className="pt-32 text-center">404 - Not Found</div>} />

    </Routes>
  </BrowserRouter>
);