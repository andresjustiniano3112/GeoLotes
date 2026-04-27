import { Route, Routes } from 'react-router-dom';

import DetalleLote from '../pages/DetalleLote';
import LandingPage from '../pages/LandingPage';
import Login from '../pages/Login';
import MapaInteractivo from '../pages/MapaInteractivo';
import PanelAdmin from '../pages/PanelAdmin';
import PantallaReserva from '../pages/PantallaReserva';
import Registro from '../pages/Registro';
import ProtectedRoute from './ProtectedRoute';

function AppRoutes({ usuario, onLogin }) {
    return (
        <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/mapa" element={<MapaInteractivo />} />
            <Route path="/lote/:id" element={<DetalleLote />} />
            <Route path="/reserva/:id" element={<PantallaReserva />} />
            <Route path="/login" element={<Login onLogin={onLogin} />} />
            <Route path="/registro" element={<Registro onLogin={onLogin} />} />
            <Route
                path="/dashboard"
                element={(
                    <ProtectedRoute usuario={usuario}>
                        <PanelAdmin usuario={usuario} />
                    </ProtectedRoute>
                )}
            />
        </Routes>
    );
}

export default AppRoutes;
