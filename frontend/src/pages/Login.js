import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogIn } from 'lucide-react';
import './Login.css';

import { login } from '../services/authService';
import { getApiError } from '../utils/formatters';

function Login({ onLogin }) {
    const navigate = useNavigate();
    const [formulario, setFormulario] = useState({
        email: '',
        password: '',
    });
    const [error, setError] = useState(null);
    const [cargando, setCargando] = useState(false);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormulario({ ...formulario, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);

        if (!formulario.email || !formulario.password) {
            setError('Por favor completa todos los campos');
            return;
        }

        try {
            setCargando(true);
            const data = await login(formulario);

            onLogin(data.usuario, data.token);
            navigate('/dashboard');
        } catch (err) {
            setError(getApiError(err, 'Error al iniciar sesión'));
        } finally {
            setCargando(false);
        }
    };

    return (
        <main className="auth-page">
            <div className="auth-container">
                <div className="auth-card">
                    <div className="auth-header">
                        <div className="auth-icon">
                            <LogIn size={40} color="#1E3A8A" />
                        </div>
                        <h1>Ingresar</h1>
                        <p>Accede a tu panel de administración</p>
                    </div>

                    <form onSubmit={handleSubmit} className="auth-form">
                        <div className="input-group">
                            <label htmlFor="email">Email</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formulario.email}
                                onChange={handleInputChange}
                                placeholder="tu@email.com"
                                required
                            />
                        </div>

                        <div className="input-group">
                            <label htmlFor="password">Contraseña</label>
                            <input
                                type="password"
                                id="password"
                                name="password"
                                value={formulario.password}
                                onChange={handleInputChange}
                                placeholder="Tu contraseña"
                                required
                            />
                        </div>

                        {error && <p className="error">{error}</p>}

                        <button type="submit" className="btn btn-primary btn-block" disabled={cargando}>
                            {cargando ? 'Ingresando...' : 'Ingresar'}
                        </button>
                    </form>

                    <div className="auth-footer">
                        <p>¿No tienes cuenta?{' '}
                            <Link to="/registro" className="auth-link">
                                Regístrate aquí
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </main>
    );
}

export default Login;
