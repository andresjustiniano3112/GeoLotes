import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, ShieldCheck, TrendingUp } from 'lucide-react';
import './LandingPage.css';

function LandingPage() {
    return (
        <main className="landing-page">
            <section className="hero">
                <div className="hero-content">
                    <h1 className="hero-title">Encuentra tu lote ideal</h1>
                    <p className="hero-subtitle">
                        Descubre lotes disponibles en las mejores urbanizaciones con tecnología de mapa interactivo.
                    </p>
                    <Link to="/mapa" className="btn btn-primary btn-lg">
                        Explorar Mapa <ArrowRight size={20} />
                    </Link>
                </div>
                <div className="hero-image">
                    <div className="image-placeholder">
                        <MapPin size={100} color="#1E3A8A" />
                    </div>
                </div>
            </section>

            <section className="beneficios">
                <h2>¿Por qué elegir GEO LOTES?</h2>
                <div className="beneficios-grid">
                    <div className="beneficio-card">
                        <div className="beneficio-icon">
                            <MapPin size={40} color="#1E3A8A" />
                        </div>
                        <h3>Mapa Interactivo</h3>
                        <p>Visualiza todos los lotes en un mapa moderno y fácil de usar.</p>
                    </div>

                    <div className="beneficio-card">
                        <div className="beneficio-icon">
                            <TrendingUp size={40} color="#1E3A8A" />
                        </div>
                        <h3>Información en Tiempo Real</h3>
                        <p>Actualización instantánea del estado de cada lote: disponible, reservado o vendido.</p>
                    </div>

                    <div className="beneficio-card">
                        <div className="beneficio-icon">
                            <ShieldCheck size={40} color="#1E3A8A" />
                        </div>
                        <h3>Reserva Online</h3>
                        <p>Proceso simple y seguro para reservar tu lote con confirmación inmediata.</p>
                    </div>
                </div>
            </section>

            <section className="cta-section">
                <h2>¿Eres una inmobiliaria?</h2>
                <p>Publica y gestiona tus lotes fácilmente en nuestra plataforma</p>
                <div className="cta-buttons">
                    <Link to="/registro" className="btn btn-primary">
                        Registrar Empresa
                    </Link>
                    <Link to="/login" className="btn btn-secondary">
                        Ingresar al Dashboard
                    </Link>
                </div>
            </section>

            <footer className="footer">
                <div className="footer-content">
                    <div className="footer-section">
                        <h4>GEO LOTES</h4>
                        <p>Plataforma inmobiliaria multiempresa para la venta de lotes.</p>
                    </div>
                    <div className="footer-section">
                        <h4>Enlaces</h4>
                        <ul>
                            <li><Link to="/">Inicio</Link></li>
                            <li><Link to="/mapa">Explorar Mapa</Link></li>
                        </ul>
                    </div>
                    <div className="footer-section">
                        <h4>Soporte</h4>
                        <p>Email: info@geolotes.com</p>
                        <p>Teléfono: +1-234-567-8900</p>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>&copy; 2024 GEO LOTES. Todos los derechos reservados.</p>
                </div>
            </footer>
        </main>
    );
}

export default LandingPage;
