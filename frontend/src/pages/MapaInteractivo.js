import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { MapContainer, Polygon, Popup, TileLayer } from 'react-leaflet';
import './MapaInteractivo.css';

import { MAPA_DEFAULT_CENTER, MAPA_DEFAULT_ZOOM } from '../constants/lotes';
import { obtenerLotes } from '../services/lotesService';
import { formatArea, formatMoney, getApiError } from '../utils/formatters';
import { filtrarLotes, getEstadoLoteConfig, getTamanoLote } from '../utils/lotes';

const filtrosIniciales = {
    estado: 'todos',
    precioMin: '',
    precioMax: '',
    tamano: '',
};

function MapaInteractivo() {
    const [lotes, setLotes] = useState([]);
    const [filtros, setFiltros] = useState(filtrosIniciales);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const cargarLotes = async () => {
            try {
                setCargando(true);
                const data = await obtenerLotes();
                setLotes(data);
            } catch (err) {
                setError(getApiError(err, 'Error al cargar lotes'));
            } finally {
                setCargando(false);
            }
        };

        cargarLotes();
    }, []);

    const lotesFiltrados = useMemo(() => filtrarLotes(lotes, filtros), [lotes, filtros]);

    const updateFiltro = (name, value) => {
        setFiltros((current) => ({ ...current, [name]: value }));
    };

    if (cargando) {
        return <div className="mapa-container"><p>Cargando lotes...</p></div>;
    }

    if (error) {
        return <div className="mapa-container"><p className="error">{error}</p></div>;
    }

    return (
        <main className="mapa-principal">
            <div className="mapa-contenedor">
                <aside className="panel-lateral">
                    <div className="panel-header">
                        <h2>Filtros</h2>
                    </div>

                    <div className="filtros-section">
                        <div className="filtro-grupo">
                            <label>Estado</label>
                            <select
                                value={filtros.estado}
                                onChange={(e) => updateFiltro('estado', e.target.value)}
                            >
                                <option value="todos">Todos</option>
                                <option value="disponible">Disponible</option>
                                <option value="reservado">Reservado</option>
                                <option value="vendido">Vendido</option>
                            </select>
                        </div>

                        <div className="filtro-grupo">
                            <label>Precio mínimo ($)</label>
                            <input
                                type="number"
                                placeholder="0"
                                value={filtros.precioMin}
                                onChange={(e) => updateFiltro('precioMin', e.target.value)}
                            />
                        </div>

                        <div className="filtro-grupo">
                            <label>Precio máximo ($)</label>
                            <input
                                type="number"
                                placeholder="999999"
                                value={filtros.precioMax}
                                onChange={(e) => updateFiltro('precioMax', e.target.value)}
                            />
                        </div>

                        <div className="filtro-grupo">
                            <label>Tamaño mínimo (m²)</label>
                            <input
                                type="number"
                                placeholder="0"
                                value={filtros.tamano}
                                onChange={(e) => updateFiltro('tamano', e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="lotes-lista">
                        <h3>Lotes ({lotesFiltrados.length})</h3>
                        <div className="lotes-scroll">
                            {lotesFiltrados.map((lote) => {
                                const estado = getEstadoLoteConfig(lote.estado);

                                return (
                                    <Link key={lote.id} to={`/lote/${lote.id}`} className="lote-item">
                                        <div className="lote-header">
                                            <h4>{lote.nombre}</h4>
                                            <span className={`estado-badge ${lote.estado}`}>
                                                {estado.label}
                                            </span>
                                        </div>
                                        <p className="lote-ubicacion">{lote.ubicacion}</p>
                                        <div className="lote-info">
                                            <span>{formatMoney(lote.precio)}</span>
                                            <span>{formatArea(getTamanoLote(lote))}</span>
                                        </div>
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                </aside>

                <div className="mapa-wrapper">
                    <MapContainer
                        center={MAPA_DEFAULT_CENTER}
                        zoom={MAPA_DEFAULT_ZOOM}
                        style={{ height: '100%', width: '100%' }}
                    >
                        <TileLayer
                            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                            attribution="&copy; OpenStreetMap contributors"
                        />

                        {lotesFiltrados.map((lote) => {
                            if (!lote.geometria?.coordinates) {
                                return null;
                            }

                            const estado = getEstadoLoteConfig(lote.estado);

                            return (
                                <Polygon
                                    key={lote.id}
                                    positions={lote.geometria.coordinates[0].map((coord) => [coord[1], coord[0]])}
                                    pathOptions={{
                                        fillColor: estado.color,
                                        weight: 2,
                                        opacity: 1,
                                        color: estado.color,
                                        dashArray: '3',
                                        fillOpacity: 0.7,
                                    }}
                                >
                                    <Popup>
                                        <div className="popup-contenido">
                                            <h4>{lote.nombre}</h4>
                                            <p>{lote.ubicacion}</p>
                                            <p><strong>{formatMoney(lote.precio)}</strong></p>
                                            <p>{formatArea(getTamanoLote(lote))}</p>
                                            <Link to={`/lote/${lote.id}`} className="popup-link">
                                                Ver detalles
                                            </Link>
                                        </div>
                                    </Popup>
                                </Polygon>
                            );
                        })}
                    </MapContainer>
                </div>
            </div>

            <div className="leyenda-mapa">
                {['disponible', 'reservado', 'vendido'].map((estadoKey) => {
                    const estado = getEstadoLoteConfig(estadoKey);

                    return (
                        <div key={estadoKey} className="leyenda-item">
                            <div className="leyenda-color" style={{ backgroundColor: estado.color }} />
                            <span>{estado.label}</span>
                        </div>
                    );
                })}
            </div>
        </main>
    );
}

export default MapaInteractivo;
