import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Building2, DollarSign, MapPin, Ruler } from 'lucide-react';
import './DetalleLote.css';

import { ESTADOS_LOTE } from '../constants/lotes';
import { obtenerLotePorId } from '../services/lotesService';
import { formatArea, formatMoney, getApiError } from '../utils/formatters';
import { getEstadoLoteConfig, getTamanoLote } from '../utils/lotes';

function DetalleLote() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [lote, setLote] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const cargarLote = async () => {
            try {
                setCargando(true);
                const data = await obtenerLotePorId(id);
                setLote(data);
            } catch (err) {
                setError(getApiError(err, 'Error al cargar el lote'));
            } finally {
                setCargando(false);
            }
        };

        cargarLote();
    }, [id]);

    if (cargando) {
        return <div className="detalle-container"><p>Cargando lote...</p></div>;
    }

    if (error || !lote) {
        return (
            <div className="detalle-container">
                <button onClick={() => navigate('/mapa')} className="btn-volver">
                    <ArrowLeft size={20} /> Volver
                </button>
                <p className="error">{error || 'Lote no encontrado'}</p>
            </div>
        );
    }

    const estado = getEstadoLoteConfig(lote.estado);
    const estaDisponible = lote.estado === ESTADOS_LOTE.DISPONIBLE;

    return (
        <main className="detalle-page">
            <div className="detalle-container">
                <button onClick={() => navigate('/mapa')} className="btn-volver">
                    <ArrowLeft size={20} /> Volver al mapa
                </button>

                <div className="detalle-grid">
                    <div className="detalle-imagen">
                        {lote.imagen_url ? (
                            <img src={lote.imagen_url} alt={lote.nombre} />
                        ) : (
                            <div className="imagen-placeholder">
                                <MapPin size={80} color="#1E3A8A" />
                            </div>
                        )}
                    </div>

                    <div className="detalle-info">
                        <div className="detalle-header">
                            <h1>{lote.nombre}</h1>
                            <span className="estado-label" style={{ backgroundColor: estado.color }}>
                                {estado.label}
                            </span>
                        </div>

                        <p className="detalle-ubicacion">
                            <MapPin size={18} />
                            {lote.ubicacion}
                        </p>

                        <div className="caracteristicas">
                            <div className="caracteristica-item">
                                <DollarSign size={24} color="#1E3A8A" />
                                <div>
                                    <label>Precio</label>
                                    <p className="valor">{formatMoney(lote.precio)}</p>
                                </div>
                            </div>

                            <div className="caracteristica-item">
                                <Ruler size={24} color="#1E3A8A" />
                                <div>
                                    <label>Tamaño</label>
                                    <p className="valor">{formatArea(getTamanoLote(lote))}</p>
                                </div>
                            </div>

                            {lote.inmobiliaria && (
                                <div className="caracteristica-item">
                                    <Building2 size={24} color="#1E3A8A" />
                                    <div>
                                        <label>Inmobiliaria</label>
                                        <p className="valor">{lote.inmobiliaria.nombre_empresa}</p>
                                    </div>
                                </div>
                            )}
                        </div>

                        {lote.descripcion && (
                            <div className="descripcion-section">
                                <h3>Descripción</h3>
                                <p>{lote.descripcion}</p>
                            </div>
                        )}

                        {estaDisponible ? (
                            <Link to={`/reserva/${lote.id}`} className="btn btn-reserva">
                                Reservar Lote
                            </Link>
                        ) : (
                            <button className="btn btn-reserva" disabled>
                                {estado.label}
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </main>
    );
}

export default DetalleLote;
