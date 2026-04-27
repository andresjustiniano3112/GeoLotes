import React, { useEffect, useState } from 'react';
import { BarChart3, Edit2, MapPin, Plus, Trash2 } from 'lucide-react';
import './PanelAdmin.css';

import {
    actualizarLote,
    crearLote,
    eliminarLotePorId,
    obtenerEstadisticasLotes,
    obtenerMisLotes,
} from '../services/lotesService';
import { formatArea, formatMoney, getApiError } from '../utils/formatters';
import { crearGeometriaDesdeCoordenadas, getEstadoLoteConfig, getTamanoLote } from '../utils/lotes';

const formularioInicial = {
    id: null,
    nombre: '',
    descripcion: '',
    precio: '',
    tamano: '',
    ubicacion: '',
    latitude: '',
    longitude: '',
    imagen_url: '',
};

function PanelAdmin({ usuario }) {
    const [vista, setVista] = useState('dashboard');
    const [lotes, setLotes] = useState([]);
    const [estadisticas, setEstadisticas] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);
    const [formulario, setFormulario] = useState(formularioInicial);

    useEffect(() => {
        if (vista === 'dashboard' || vista === 'lotes') {
            cargarDatos();
        }
    }, [vista]);

    const cargarDatos = async () => {
        try {
            setCargando(true);
            const [lotesData, estadisticasData] = await Promise.all([
                obtenerMisLotes(),
                obtenerEstadisticasLotes(),
            ]);

            setLotes(lotesData);
            setEstadisticas(estadisticasData);
        } catch (err) {
            setError(getApiError(err, 'Error al cargar los datos'));
        } finally {
            setCargando(false);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormulario({ ...formulario, [name]: value });
    };

    const limpiarFormulario = () => {
        setFormulario(formularioInicial);
    };

    const abrirFormularioNuevo = () => {
        limpiarFormulario();
        setVista('nuevo');
    };

    const buildLotePayload = () => ({
        nombre: formulario.nombre,
        descripcion: formulario.descripcion,
        precio: parseFloat(formulario.precio),
        'tamaÃ±o': parseFloat(formulario.tamano),
        ubicacion: formulario.ubicacion,
        latitude: parseFloat(formulario.latitude),
        longitude: parseFloat(formulario.longitude),
        imagen_url: formulario.imagen_url,
        geometria: crearGeometriaDesdeCoordenadas(formulario.latitude, formulario.longitude),
    });

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const datosEnvio = buildLotePayload();

            if (formulario.id) {
                await actualizarLote(formulario.id, datosEnvio);
            } else {
                await crearLote(datosEnvio);
            }

            setVista('lotes');
            limpiarFormulario();
            cargarDatos();
        } catch (err) {
            setError(getApiError(err, 'Error al guardar el lote'));
        }
    };

    const editarLote = (lote) => {
        setFormulario({
            id: lote.id,
            nombre: lote.nombre,
            descripcion: lote.descripcion || '',
            precio: lote.precio,
            tamano: getTamanoLote(lote),
            ubicacion: lote.ubicacion,
            latitude: lote.latitude,
            longitude: lote.longitude,
            imagen_url: lote.imagen_url || '',
        });
        setVista('nuevo');
    };

    const eliminarLote = async (id) => {
        if (window.confirm('¿Estás seguro de que deseas eliminar este lote?')) {
            try {
                await eliminarLotePorId(id);
                cargarDatos();
            } catch (err) {
                setError(getApiError(err, 'Error al eliminar el lote'));
            }
        }
    };

    return (
        <main className="panel-admin-page">
            <div className="admin-container">
                <aside className="admin-sidebar">
                    <div className="sidebar-header">
                        <h2>Panel Admin</h2>
                        <p>{usuario.nombre_empresa}</p>
                    </div>

                    <nav className="admin-nav">
                        <button
                            className={`admin-nav-link ${vista === 'dashboard' ? 'active' : ''}`}
                            onClick={() => setVista('dashboard')}
                        >
                            <BarChart3 size={20} />
                            Dashboard
                        </button>
                        <button
                            className={`admin-nav-link ${vista === 'lotes' ? 'active' : ''}`}
                            onClick={() => setVista('lotes')}
                        >
                            <MapPin size={20} />
                            Mis Lotes
                        </button>
                        <button
                            className={`admin-nav-link ${vista === 'nuevo' ? 'active' : ''}`}
                            onClick={abrirFormularioNuevo}
                        >
                            <Plus size={20} />
                            Nuevo Lote
                        </button>
                    </nav>
                </aside>

                <div className="admin-content">
                    {error && (
                        <div className="alert alert-error">
                            {error}
                            <button onClick={() => setError(null)} aria-label="Cerrar alerta">×</button>
                        </div>
                    )}

                    {vista === 'dashboard' && (
                        <div className="dashboard-view">
                            <h1>Dashboard</h1>

                            {cargando ? (
                                <p>Cargando...</p>
                            ) : estadisticas ? (
                                <>
                                    <div className="stats-grid">
                                        <div className="stat-card">
                                            <div className="stat-value">{estadisticas.total}</div>
                                            <div className="stat-label">Total de Lotes</div>
                                        </div>

                                        {estadisticas.por_estado?.map((item) => {
                                            const estado = getEstadoLoteConfig(item.estado);

                                            return (
                                                <div key={item.estado} className="stat-card">
                                                    <div className="stat-value">{item.cantidad}</div>
                                                    <div className="stat-label">{estado.label}</div>
                                                </div>
                                            );
                                        })}
                                    </div>

                                    <div className="estado-chart">
                                        <h3>Estado de Lotes</h3>
                                        <div className="chart-bars">
                                            {estadisticas.por_estado?.map((item) => {
                                                const estado = getEstadoLoteConfig(item.estado);
                                                const percentage = estadisticas.total
                                                    ? (item.cantidad / estadisticas.total) * 100
                                                    : 0;

                                                return (
                                                    <div key={item.estado} className="chart-bar">
                                                        <div className="bar-label">{estado.label}</div>
                                                        <div className="bar-container">
                                                            <div
                                                                className="bar-fill"
                                                                style={{
                                                                    width: `${percentage}%`,
                                                                    backgroundColor: estado.color,
                                                                }}
                                                            />
                                                        </div>
                                                        <div className="bar-value">{item.cantidad}</div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>
                                </>
                            ) : null}
                        </div>
                    )}

                    {vista === 'lotes' && (
                        <div className="lotes-view">
                            <div className="view-header">
                                <h1>Mis Lotes</h1>
                                <button className="btn btn-primary" onClick={abrirFormularioNuevo}>
                                    <Plus size={20} /> Nuevo Lote
                                </button>
                            </div>

                            {cargando ? (
                                <p>Cargando...</p>
                            ) : lotes.length === 0 ? (
                                <div className="empty-state">
                                    <MapPin size={50} />
                                    <p>No tienes lotes publicados aún</p>
                                    <button className="btn btn-primary" onClick={abrirFormularioNuevo}>
                                        Crear tu primer lote
                                    </button>
                                </div>
                            ) : (
                                <div className="lotes-table">
                                    <table>
                                        <thead>
                                            <tr>
                                                <th>Nombre</th>
                                                <th>Ubicación</th>
                                                <th>Precio</th>
                                                <th>Tamaño</th>
                                                <th>Estado</th>
                                                <th>Acciones</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {lotes.map((lote) => {
                                                const estado = getEstadoLoteConfig(lote.estado);

                                                return (
                                                    <tr key={lote.id}>
                                                        <td>{lote.nombre}</td>
                                                        <td>{lote.ubicacion}</td>
                                                        <td>{formatMoney(lote.precio)}</td>
                                                        <td>{formatArea(getTamanoLote(lote))}</td>
                                                        <td>
                                                            <span className={`estado-badge ${lote.estado}`}>
                                                                {estado.label}
                                                            </span>
                                                        </td>
                                                        <td className="acciones">
                                                            <button
                                                                className="btn-icon btn-edit"
                                                                onClick={() => editarLote(lote)}
                                                                title="Editar"
                                                            >
                                                                <Edit2 size={16} />
                                                            </button>
                                                            <button
                                                                className="btn-icon btn-delete"
                                                                onClick={() => eliminarLote(lote.id)}
                                                                title="Eliminar"
                                                            >
                                                                <Trash2 size={16} />
                                                            </button>
                                                        </td>
                                                    </tr>
                                                );
                                            })}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>
                    )}

                    {vista === 'nuevo' && (
                        <div className="nuevo-lote-view">
                            <div className="view-header">
                                <h1>{formulario.id ? 'Editar Lote' : 'Crear Nuevo Lote'}</h1>
                            </div>

                            <form onSubmit={handleSubmit} className="lote-form">
                                <div className="form-grid">
                                    <div className="input-group">
                                        <label>Nombre del Lote*</label>
                                        <input
                                            type="text"
                                            name="nombre"
                                            value={formulario.nombre}
                                            onChange={handleInputChange}
                                            placeholder="Ej: Lote A-101"
                                            required
                                        />
                                    </div>

                                    <div className="input-group">
                                        <label>Ubicación*</label>
                                        <input
                                            type="text"
                                            name="ubicacion"
                                            value={formulario.ubicacion}
                                            onChange={handleInputChange}
                                            placeholder="Ej: Calle Principal 123"
                                            required
                                        />
                                    </div>

                                    <div className="input-group">
                                        <label>Precio ($)*</label>
                                        <input
                                            type="number"
                                            name="precio"
                                            value={formulario.precio}
                                            onChange={handleInputChange}
                                            placeholder="0"
                                            required
                                        />
                                    </div>

                                    <div className="input-group">
                                        <label>Tamaño (m²)*</label>
                                        <input
                                            type="number"
                                            name="tamano"
                                            value={formulario.tamano}
                                            onChange={handleInputChange}
                                            placeholder="0"
                                            required
                                        />
                                    </div>

                                    <div className="input-group">
                                        <label>Latitud*</label>
                                        <input
                                            type="number"
                                            name="latitude"
                                            value={formulario.latitude}
                                            onChange={handleInputChange}
                                            placeholder="-0.22"
                                            step="0.0001"
                                            required
                                        />
                                    </div>

                                    <div className="input-group">
                                        <label>Longitud*</label>
                                        <input
                                            type="number"
                                            name="longitude"
                                            value={formulario.longitude}
                                            onChange={handleInputChange}
                                            placeholder="-78.50"
                                            step="0.0001"
                                            required
                                        />
                                    </div>

                                    <div className="input-group full-width">
                                        <label>Descripción</label>
                                        <textarea
                                            name="descripcion"
                                            value={formulario.descripcion}
                                            onChange={handleInputChange}
                                            placeholder="Describe las características del lote..."
                                            rows="4"
                                        />
                                    </div>

                                    <div className="input-group full-width">
                                        <label>URL de Imagen</label>
                                        <input
                                            type="url"
                                            name="imagen_url"
                                            value={formulario.imagen_url}
                                            onChange={handleInputChange}
                                            placeholder="https://..."
                                        />
                                    </div>
                                </div>

                                <div className="form-actions">
                                    <button type="submit" className="btn btn-primary">
                                        {formulario.id ? 'Actualizar' : 'Crear'} Lote
                                    </button>
                                    <button
                                        type="button"
                                        className="btn btn-secondary"
                                        onClick={() => {
                                            limpiarFormulario();
                                            setVista('lotes');
                                        }}
                                    >
                                        Cancelar
                                    </button>
                                </div>
                            </form>
                        </div>
                    )}
                </div>
            </div>
        </main>
    );
}

export default PanelAdmin;
