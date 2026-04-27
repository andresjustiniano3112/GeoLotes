# 🏗️ Arquitectura - GEO LOTES

## 📊 Diagrama de Arquitectura

```
┌─────────────────────────────────────────────────────────────┐
│                    FRONTEND (React)                          │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  Landing Page  │  Mapa Interactivo  │  Dashboard Admin      │
│  └─────────┘   │  └────────────┘    │  └──────────────┘    │
│                │                     │                       │
│  Detalle Lote  │  Auth (Login/Reg)   │  CRUD Lotes          │
│  └──────────┘  │  └───────────────┘  │  └─────────────┘    │
│                │                     │                       │
│  Reserva Lote  │                     │  Estadísticas        │
│  └──────────┘  │                     │  └───────────────┘  │
│                                                               │
│  React Router → Navegación entre páginas                    │
│  Axios → Comunicación con Backend                           │
│  React Leaflet → Mapas Interactivos                         │
│                                                               │
└──────────────────────┬──────────────────────────────────────┘
                       │ API REST (JSON)
                       ▼
┌─────────────────────────────────────────────────────────────┐
│                 API - Node + Express                         │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  Routes                 Controllers              Models      │
│  ├─ /auth              ├─ Auth                 ├─ User      │
│  │  ├─ registro        │  ├─ registro          ├─ Lote      │
│  │  └─ login           │  └─ login             └─ Reserva   │
│  │                     │                                     │
│  ├─ /lotes             ├─ Lotes                             │
│  │  ├─ GET /           │  ├─ obtenerTodos                   │
│  │  ├─ GET /:id        │  ├─ obtenerPorId                   │
│  │  ├─ POST /          │  ├─ crearLote                      │
│  │  ├─ PUT /:id        │  ├─ actualizarLote                 │
│  │  ├─ DELETE /:id     │  ├─ eliminarLote                   │
│  │  └─ /dashboard/*    │  └─ estadísticas                   │
│  │                     │                                     │
│  └─ /reservas          ├─ Reservas                          │
│     ├─ POST /          │  ├─ crearReserva                   │
│     ├─ POST /:id/pagar │  ├─ confirmarPago                  │
│     └─ POST /:id/cancel│  └─ cancelarReserva                │
│                        │                                     │
│                        └─ AUTH (JWT)                         │
│                           └─ verificarToken                 │
│                                                               │
└──────────────────────┬──────────────────────────────────────┘
                       │ SQL (Sequelize ORM)
                       ▼
┌─────────────────────────────────────────────────────────────┐
│              SQLite Database                                 │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  users                 lotes                  reservas       │
│  ├─ id (UUID)          ├─ id (UUID)          ├─ id (UUID)   │
│  ├─ nombre_empresa     ├─ nombre             ├─ lote_id     │
│  ├─ email              ├─ descripcion        ├─ nombre_c    │
│  ├─ password (bcrypt)  ├─ precio             ├─ email_c     │
│  ├─ telefono           ├─ tamaño             ├─ telefono_c  │
│  ├─ ciudad             ├─ ubicacion          ├─ estado      │
│  ├─ createdAt          ├─ latitude           ├─ fecha_pago  │
│  └─ updatedAt          ├─ longitude          ├─ createdAt   │
│                        ├─ estado             └─ updatedAt   │
│                        ├─ imagen_url                         │
│                        ├─ geometria (GeoJSON)               │
│                        ├─ inmobiliaria_id                   │
│                        ├─ createdAt                         │
│                        └─ updatedAt                         │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

## 🔄 Flujos de Datos

### Flujo 1: Usuario Público - Explorar y Reservar Lote

```
Usuario Abre App
    ↓
Landing Page
    ↓
Click "Explorar Mapa"
    ↓
MapaInteractivo → GET /api/lotes
    ↓
Mostrar lotes en mapa y lista
    ↓
Click en lote → GET /api/lotes/:id
    ↓
DetalleLote (muestra info)
    ↓
Click "Reservar" → PantallaReserva
    ↓
Rellena formulario
    ↓
POST /api/reservas (envía datos)
    ↓
Pago Simulado (QR)
    ↓
POST /api/reservas/:id/pagar
    ↓
✅ Confirmación y Email
```

### Flujo 2: Inmobiliaria - Gestionar Lotes

```
Empresa Abre App
    ↓
Click "Registrarse"
    ↓
Rellena formulario
    ↓
POST /api/auth/registro (crea usuario)
    ↓
JWT Token generado → localStorage
    ↓
Redirige a Dashboard
    ↓
Click "Nuevo Lote"
    ↓
Rellena datos (nombre, precio, coordenadas, etc.)
    ↓
POST /api/lotes (con token)
    ↓
Lote creado en BD
    ↓
GET /api/lotes/dashboard/mis-lotes
    ↓
Mostrar lotes en tabla
    ↓
Opciones: Editar (PUT) → Eliminar (DELETE)
    ↓
GET /api/lotes/dashboard/estadisticas
    ↓
Mostrar gráficos (disponibles, reservados, vendidos)
```

## 🔐 Autenticación y Seguridad

```
┌──────────────────────────────────────────┐
│         Autenticación JWT                │
└──────────────────────────────────────────┘
       
POST /api/auth/registro
  ├─ Email único ✓
  ├─ Contraseña bcrypt (10 rondas)
  └─ JWT token (válido 7 días)

POST /api/auth/login
  ├─ Verificar email
  ├─ Comparar contraseña con bcrypt
  └─ JWT token

Middleware: verificarToken
  ├─ Extrae token del header
  ├─ Verifica con JWT_SECRET
  ├─ Si válido → req.usuario
  └─ Si inválido → 403 Error

Rutas Protegidas:
  ├─ POST /api/lotes
  ├─ PUT /api/lotes/:id
  └─ DELETE /api/lotes/:id
```

## 📡 Endpoints API

### Autenticación
| Método | Ruta | Datos | Respuesta |
|--------|------|-------|-----------|
| POST | `/auth/registro` | empresa, email, password | token, usuario |
| POST | `/auth/login` | email, password | token, usuario |

### Lotes (Público)
| Método | Ruta | Filtros | Respuesta |
|--------|------|---------|-----------|
| GET | `/lotes` | estado, precio, tamaño | [lotes] |
| GET | `/lotes/:id` | - | lote |

### Lotes (Protegido)
| Método | Ruta | Body | Respuesta |
|--------|------|------|-----------|
| POST | `/lotes` | nombre, precio, tamaño... | lote |
| PUT | `/lotes/:id` | (cualquier campo) | lote actualizado |
| DELETE | `/lotes/:id` | - | mensaje |
| GET | `/lotes/dashboard/mis-lotes` | - | [mis lotes] |
| GET | `/lotes/dashboard/estadisticas` | - | {total, por_estado} |

### Reservas
| Método | Ruta | Body | Respuesta |
|--------|------|------|-----------|
| POST | `/reservas` | lote_id, nombre_c, email_c, tel_c | reserva |
| GET | `/reservas/lote/:lote_id` | - | [reservas] |
| POST | `/reservas/:id/pagar` | - | reserva confirmada |
| POST | `/reservas/:id/cancelar` | - | mensaje |

## 🎨 Estados de UI

```
Lote:
├─ Disponible (Verde #10B981)
├─ Reservado (Amarillo #F59E0B)
└─ Vendido (Rojo #EF4444)

Reserva:
├─ Pendiente → En proceso de pago
├─ Confirmada → Pago completado
└─ Cancelada → Reserva rechazada

Usuario:
├─ Público → Sin autenticación
└─ Autenticado → Con JWT token (inmobiliaria)
```

## 💾 Ciclo de Vida de un Lote

```
1. CREACIÓN
   Inmobiliaria crea lote en Dashboard
   → POST /api/lotes
   → Estado: "disponible"

2. VISUALIZACIÓN
   Usuario público ve lote en mapa
   → GET /api/lotes
   → Mostrar como polígono verde

3. RESERVA
   Usuario reserva lote
   → POST /api/reservas
   → Estado lote: "reservado"
   → Mostrar como polígono amarillo

4. PAGO
   Usuario confirma pago
   → POST /api/reservas/:id/pagar
   → Estado lote: "vendido"
   → Mostrar como polígono rojo

5. CANCELACIÓN (Opcional)
   Usuario cancela reserva
   → POST /api/reservas/:id/cancelar
   → Estado lote vuelve a: "disponible"
   → Vuelve a mostrar como polígono verde
```

## 🚀 Rendimiento

- Frontend: SPA (Single Page Application) → Carga rápida
- API: JSON → Bajo ancho de banda
- BD: SQLite → Consultas rápidas para desarrollo
- Caché: localStorage → Tokens y datos del usuario

## 📈 Escalabilidad Futura

```
Producción:
├─ PostgreSQL (en lugar de SQLite)
├─ Redis (caché)
├─ AWS S3 (imágenes)
├─ Cloudflare (CDN)
├─ Docker (contenedores)
├─ PM2 (process manager)
└─ JWT refresh tokens
```
