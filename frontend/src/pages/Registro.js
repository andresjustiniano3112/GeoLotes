import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus } from 'lucide-react';
import './Registro.css';

import { registrarEmpresa } from '../services/authService';
import { getApiError } from '../utils/formatters';

function Registro({ onLogin }) {
    const navigate = useNavigate();
    const [formulario, setFormulario] = useState({
        nombre_empresa: '',
        email: '',
        password: '',
        confirmPassword: '',
        telefono: '',
        ciudad: '',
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

        if (!formulario.nombre_empresa || !formulario.email || !formulario.password) {
            setError('Por favor completa los campos obligatorios');
            return;
        }

        if (formulario.password !== formulario.confirmPassword) {
            setError('Las contraseñas no coinciden');
            return;
        }

        if (formulario.password.length < 6) {
            setError('La contraseña debe tener al menos 6 caracteres');
            return;
        }

        try {
            setCargando(true);
            const { confirmPassword, ...dataEnvio } = formulario;
            const data = await registrarEmpresa(dataEnvio);

            onLogin(data.usuario, data.token);
            navigate('/dashboard');
        } catch (err) {
            setError(getApiError(err, 'Error al registrar la empresa'));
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
                            <UserPlus size={40} color="#1E3A8A" />
                        </div>
                        <h1>Registrar Empresa</h1>
                        <p>Crea una cuenta en GEO LOTES</p>
                    </div>

                    <form onSubmit={handleSubmit} className="auth-form">
                        <div className="input-group">
                            <label htmlFor="nombre_empresa">Nombre de Empresa*</label>
                            <input
                                type="text"
                                id="nombre_empresa"
                                name="nombre_empresa"
                                value={formulario.nombre_empresa}
                                onChange={handleInputChange}
                                placeholder="Mi Inmobiliaria"
                                required
                            />
                        </div>

                        <div className="input-group">
                            <label htmlFor="email">Email*</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formulario.email}
                                onChange={handleInputChange}
                                placeholder="contacto@inmobiliaria.com"
                                required
                            />
                        </div>

                        <div className="input-group">
                            <label htmlFor="password">Contraseña*</label>
                            <input
                                type="password"
                                id="password"
                                name="password"
                                value={formulario.password}
                                onChange={handleInputChange}
                                placeholder="Mínimo 6 caracteres"
                                required
                            />
                        </div>

                        <div className="input-group">
                            <label htmlFor="confirmPassword">Confirmar Contraseña*</label>
                            <input
                                type="password"
                                id="confirmPassword"
                                name="confirmPassword"
                                value={formulario.confirmPassword}
                                onChange={handleInputChange}
                                placeholder="Repite la contraseña"
                                required
                            />
                        </div>

                        <div className="input-group">
                            <label htmlFor="telefono">Teléfono</label>
                            <input
                                type="tel"
                                id="telefono"
                                name="telefono"
                                value={formulario.telefono}
                                onChange={handleInputChange}
                                placeholder="+1-234-567-8900"
                            />
                        </div>

                        <div className="input-group">
                            <label htmlFor="ciudad">Ciudad</label>
                            <input
                                type="text"
                                id="ciudad"
                                name="ciudad"
                                value={formulario.ciudad}
                                onChange={handleInputChange}
                                placeholder="Ciudad donde opera"
                            />
                        </div>

                        {error && <p className="error">{error}</p>}

                        <button type="submit" className="btn btn-primary btn-block" disabled={cargando}>
                            {cargando ? 'Registrando...' : 'Crear Cuenta'}
                        </button>
                    </form>

                    <div className="auth-footer">
                        <p>¿Ya tienes cuenta?{' '}
                            <Link to="/login" className="auth-link">
                                Inicia sesión aquí
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </main>
    );
}

export default Registro;
