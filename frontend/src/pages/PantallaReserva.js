import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle, QrCode } from 'lucide-react';
import './PantallaReserva.css';

import { obtenerLotePorId } from '../services/lotesService';
import { crearReserva, pagarReserva } from '../services/reservasService';
import { formatMoney, getApiError } from '../utils/formatters';

function PantallaReserva() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [lote, setLote] = useState(null);
    const [paso, setPaso] = useState(1);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);
    const [formulario, setFormulario] = useState({
        nombre_cliente: '',
        email_cliente: '',
        telefono_cliente: '',
    });
    const [reservaId, setReservaId] = useState(null);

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

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormulario({ ...formulario, [name]: value });
    };

    const handleCrearReserva = async (e) => {
        e.preventDefault();

        if (!formulario.nombre_cliente || !formulario.email_cliente || !formulario.telefono_cliente) {
            setError('Por favor completa todos los campos');
            return;
        }

        try {
            const data = await crearReserva({
                lote_id: id,
                ...formulario,
            });

            setReservaId(data.reserva.id);
            setPaso(2);
            setError(null);
        } catch (err) {
            setError(getApiError(err, 'Error al crear la reserva'));
        }
    };

    const confirmarPago = async () => {
        try {
            await pagarReserva(reservaId);
            setPaso(3);
            setError(null);
        } catch (err) {
            setError(getApiError(err, 'Error al confirmar el pago'));
        }
    };

    if (cargando) {
        return <div className="reserva-container"><p>Cargando...</p></div>;
    }

    if (error && paso === 1) {
        return (
            <div className="reserva-container">
                <button onClick={() => navigate('/mapa')} className="btn-volver">
                    <ArrowLeft size={20} /> Volver
                </button>
                <p className="error">{error}</p>
            </div>
        );
    }

    return (
        <main className="reserva-page">
            <div className="reserva-container">
                {paso < 3 && (
                    <button onClick={() => navigate(`/lote/${id}`)} className="btn-volver">
                        <ArrowLeft size={20} /> Volver
                    </button>
                )}

                {paso === 1 && (
                    <div className="reserva-form-section">
                        <div className="reserva-header">
                            <h1>Reservar Lote</h1>
                            {lote && (
                                <div className="lote-resumen">
                                    <h3>{lote.nombre}</h3>
                                    <p>{lote.ubicacion}</p>
                                    <p className="precio">{formatMoney(lote.precio)}</p>
                                </div>
                            )}
                        </div>

                        <form onSubmit={handleCrearReserva} className="formulario-reserva">
                            <div className="input-group">
                                <label htmlFor="nombre">Nombre Completo*</label>
                                <input
                                    type="text"
                                    id="nombre"
                                    name="nombre_cliente"
                                    value={formulario.nombre_cliente}
                                    onChange={handleInputChange}
                                    placeholder="Tu nombre completo"
                                    required
                                />
                            </div>

                            <div className="input-group">
                                <label htmlFor="email">Email*</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email_cliente"
                                    value={formulario.email_cliente}
                                    onChange={handleInputChange}
                                    placeholder="tu@email.com"
                                    required
                                />
                            </div>

                            <div className="input-group">
                                <label htmlFor="telefono">Teléfono*</label>
                                <input
                                    type="tel"
                                    id="telefono"
                                    name="telefono_cliente"
                                    value={formulario.telefono_cliente}
                                    onChange={handleInputChange}
                                    placeholder="+1-234-567-8900"
                                    required
                                />
                            </div>

                            {error && <p className="error">{error}</p>}

                            <button type="submit" className="btn btn-principal">
                                Continuar a Pago
                            </button>
                        </form>
                    </div>
                )}

                {paso === 2 && (
                    <div className="reserva-pago-section">
                        <div className="pago-card">
                            <QrCode size={120} color="#1E3A8A" />
                            <h2>Pago Simulado</h2>
                            <p>Total a pagar:</p>
                            <div className="monto-pago">
                                {formatMoney(lote?.precio)}
                            </div>
                            <p className="instrucciones">
                                En una aplicación real, aquí mostrarías un código QR, tarjeta de crédito o pasarela de pago.
                            </p>

                            <button onClick={confirmarPago} className="btn btn-principal btn-lg">
                                Confirmar Pago
                            </button>

                            <button onClick={() => setPaso(1)} className="btn btn-secondary">
                                Volver
                            </button>
                        </div>
                    </div>
                )}

                {paso === 3 && (
                    <div className="reserva-exito-section">
                        <div className="success-card">
                            <CheckCircle size={100} color="#10B981" />
                            <h2>¡Reserva Confirmada!</h2>
                            <p>Tu lote ha sido reservado exitosamente.</p>

                            <div className="confirmacion-detalles">
                                <div className="detalle-item">
                                    <label>Lote</label>
                                    <p>{lote?.nombre}</p>
                                </div>
                                <div className="detalle-item">
                                    <label>Cliente</label>
                                    <p>{formulario.nombre_cliente}</p>
                                </div>
                                <div className="detalle-item">
                                    <label>Email</label>
                                    <p>{formulario.email_cliente}</p>
                                </div>
                                <div className="detalle-item">
                                    <label>Monto Pagado</label>
                                    <p className="monto">{formatMoney(lote?.precio)}</p>
                                </div>
                            </div>

                            <p className="mensaje-confirmacion">
                                Te hemos enviado un email de confirmación. Por favor revisa tu cuenta de correo.
                            </p>

                            <Link to="/" className="btn btn-principal">
                                Ir al Inicio
                            </Link>
                        </div>
                    </div>
                )}
            </div>
        </main>
    );
}

export default PantallaReserva;
