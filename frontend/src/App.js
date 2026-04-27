import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import './App.css';

import Navigation from './components/Navigation';
import { useAuth } from './hooks/useAuth';
import AppRoutes from './routes/AppRoutes';

function App() {
    const { usuario, handleLogin, handleLogout } = useAuth();

    return (
        <Router>
            <div className="app">
                <Navigation usuario={usuario} onLogout={handleLogout} />
                <AppRoutes usuario={usuario} onLogin={handleLogin} />
            </div>
        </Router>
    );
}

export default App;
