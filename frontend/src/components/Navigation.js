import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogOut, MapPin, Menu, X } from 'lucide-react';
import './Navigation.css';

function Navigation({ usuario, onLogout }) {
    const [menuAbierto, setMenuAbierto] = useState(false);
    const navigate = useNavigate();

    const closeMenu = () => setMenuAbierto(false);

    const handleLogout = () => {
        onLogout();
        navigate('/');
        closeMenu();
    };

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <Link to="/" className="navbar-logo" onClick={closeMenu}>
                    <MapPin className="logo-icon" size={28} />
                    GEO LOTES
                </Link>

                <div className={`nav-menu ${menuAbierto ? 'active' : ''}`}>
                    <Link to="/" className="nav-link" onClick={closeMenu}>
                        Inicio
                    </Link>
                    <Link to="/mapa" className="nav-link" onClick={closeMenu}>
                        Explorar Mapa
                    </Link>

                    {usuario ? (
                        <>
                            <Link to="/dashboard" className="nav-link" onClick={closeMenu}>
                                Dashboard
                            </Link>
                            <div className="nav-user">
                                <span className="user-info">{usuario.nombre_empresa}</span>
                                <button className="logout-btn" onClick={handleLogout}>
                                    <LogOut size={18} />
                                    Salir
                                </button>
                            </div>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="nav-link" onClick={closeMenu}>
                                Ingresar
                            </Link>
                            <Link to="/registro" className="nav-link nav-link-primary" onClick={closeMenu}>
                                Registrarse
                            </Link>
                        </>
                    )}
                </div>

                <button
                    className="menu-toggle"
                    onClick={() => setMenuAbierto(!menuAbierto)}
                    aria-label={menuAbierto ? 'Cerrar menú' : 'Abrir menú'}
                >
                    {menuAbierto ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>
        </nav>
    );
}

export default Navigation;
