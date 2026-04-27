# GEO LOTES

Plataforma inmobiliaria multiempresa (SaaS) para publicar y gestionar lotes en un mapa interactivo.

## Características

- ✅ **Mapa Interactivo** - Visualización de lotes con colores por estado
- ✅ **Gestión Multiempresa** - Cada inmobiliaria gestiona sus propios lotes
- ✅ **Panel de Administración** - CRUD completo de lotes y estadísticas
- ✅ **Sistema de Reservas** - Reserva online con pago simulado
- ✅ **Autenticación Segura** - JWT para proteger las rutas
- ✅ **Responsive Design** - Funciona en desktop y mobile

## Tecnologías

### Frontend
- React 18
- React Router DOM
- React Leaflet (Mapa interactivo)
- Axios (Cliente HTTP)
- Lucide Icons

### Backend
- Node.js
- Express (Framework web)
- SQLite (Base de datos)
- Sequelize (ORM)
- JWT (Autenticación)
- bcryptjs (Encriptación de contraseñas)

## Estructura del Proyecto

```
geo-lotes/
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Lote.js
│   │   ├── Reserva.js
│   │   └── index.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── lotesController.js
│   │   └── reservasController.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── lotes.js
│   │   └── reservas.js
│   ├── middlewares/
│   │   └── verificarToken.js
│   ├── package.json
│   ├── .env
│   └── server.js
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── pages/
│   │   │   ├── LandingPage.js / .css
│   │   │   ├── MapaInteractivo.js / .css
│   │   │   ├── DetalleLote.js / .css
│   │   │   ├── PantallaReserva.js / .css
│   │   │   ├── PanelAdmin.js / .css
│   │   │   ├── Login.js / .css
│   │   │   └── Registro.js / .css
│   │   ├── components/
│   │   │   ├── Navigation.js / .css
│   │   ├── App.js / .css
│   │   ├── index.js
│   │   └── index.css
│   ├── package.json
│   ├── .env
│   └── README.md
│
└── README.md
```

## Instalación

### Requisitos
- Node.js 16+
- npm o yarn

### Backend

```bash
cd backend

# Instalar dependencias
npm install

# Crear archivo .env (ya existe con valores por defecto)
# Configurar variables si es necesario

# Iniciar servidor
npm start

# O para desarrollo com auto-reload
npm run dev
```

El backend estará disponible en `http://localhost:5000`

### Frontend

```bash
cd frontend

# Instalar dependencias
npm install

# Asegúrate que el .env apunta al backend correcto
# REACT_APP_API_URL=http://localhost:5000/api

# Iniciar servidor de desarrollo
npm start

# O compilar para producción
npm run build
```

El frontend estará disponible en `http://localhost:3000`

## Rutas API

### Autenticación
- `POST /api/auth/registro` - Registrar nueva inmobiliaria
- `POST /api/auth/login` - Iniciar sesión

### Lotes (Públicos)
- `GET /api/lotes` - Obtener todos los lotes con filtros
- `GET /api/lotes/:id` - Obtener detalle de un lote

### Lotes (Protegidas)
- `POST /api/lotes` - Crear nuevo lote (requiere token)
- `PUT /api/lotes/:id` - Actualizar lote (requiere token)
- `DELETE /api/lotes/:id` - Eliminar lote (requiere token)
- `GET /api/lotes/dashboard/mis-lotes` - Obtener mis lotes
- `GET /api/lotes/dashboard/estadisticas` - Obtener estadísticas

### Reservas
- `POST /api/reservas` - Crear reserva
- `GET /api/reservas/lote/:lote_id` - Obtener reservas de un lote
- `POST /api/reservas/:reserva_id/pagar` - Confirmar pago
- `POST /api/reservas/:reserva_id/cancelar` - Cancelar reserva

## Flujo de Usuarios

### Usuario Público
1. Ver landing page
2. Explorar mapa interactivo de lotes
3. Ver detalle de lote
4. Reservar lote (con pago simulado)

### Inmobiliaria (Empresa)
1. Registrarse/ Iniciar sesión
2. Ver dashboard con estadísticas
3. Crear/editar/eliminar lotes
4. Cargar lotes en el mapa
5. Ver reservas de sus lotes

## Características de Diseño

- **Colores**: Azul (#1E3A8A) como primario, blanco y gris claro
- **Tipografía**: Fuentes del sistema
- **Componentes**: Tarjetas (cards), botones, inputs modernos
- **Estados de Lotes**:
  - 🟢 Verde: Disponible
  - 🟡 Amarillo: Reservado
  - 🔴 Rojo: Vendido

## Créditos

Diseño inspirado en Airbnb y Google Maps.

## Licencia

MIT License

---

**Nota**: Este es un prototipo educativo. Para producción, se recomienda:
- Implementar validaciones más robustas
- Agregar sistema de pago real
- Implementar autenticación OAuth
- Agregar tests unitarios e integración
- Implementar caché (Redis)
- Configurar HTTPS
- Agregar logging y monitoreo
