# 🚀 Guía Rápida - GEO LOTES

## Inicio Rápido (5 minutos)

### 1️⃣ Terminal 1 - Backend

```bash
cd backend
npm install
npm start
```

✅ Backend corriendo en http://localhost:5000

### 2️⃣ Terminal 2 - Frontend

```bash
cd frontend
npm install
npm start
```

✅ Frontend corriendo en http://localhost:3000

---

## 🧪 Probar la Aplicación

### Opción 1: Como Usuario Público
1. Abre http://localhost:3000
2. Haz clic en "Explorar Mapa"
3. Filtra lotes por estado, precio o tamaño
4. Haz clic en un lote para ver detalles
5. Reserva un lote (con pago simulado)

### Opción 2: Como Inmobiliaria
1. Abre http://localhost:3000/registro
2. Crea una cuenta:
   - Nombre: "Mi Inmobiliaria"
   - Email: "info@mininmobiliaria.com"
   - Contraseña: "123456"
3. Completa los datos opcionales
4. Accede al Dashboard
5. Crea un nuevo lote con:
   - Nombre: "Lote A-101"
   - Ubicación: "Calle Principal 123"
   - Precio: 50000
   - Tamaño: 500
   - Latitud: -0.22
   - Longitud: -78.50

---

## 📊 Dashboard Admin

**Acceso**: Click en "Dashboard" (solo cuando estés logueado)

Funcionalidades:
- 📈 **Dashboard**: Ver estadísticas totales
- 📍 **Mis Lotes**: Listar, editar, eliminar lotes
- ➕ **Nuevo Lote**: Crear lotes con geolocalización

---

## 🗺️ Mapa Interactivo

Características:
- Ver lotes como polígonos en el mapa
- Filtrar por estado, precio, tamaño
- Hacer click en un lote para ver detalles
- Panel lateral con lista de lotes

Estados de color:
- 🟢 Verde = Disponible
- 🟡 Amarillo = Reservado
- 🔴 Rojo = Vendido

---

## 💾 Base de Datos

La Base de datos se crea automáticamente en `backend/database.sqlite`

Tablas:
- **users**: Inmobiliarias registradas
- **lotes**: Lotes publicados
- **reservas**: Reservas realizadas

---

## 🔐 Autenticación

Sistema JWT:
- Las credenciales se guardan en `localStorage`
- Token válido por 7 días
- Se requiere token para: crear/editar/eliminar lotes

---

## ⚙️ Configuración

### Backend (.env)
```
PORT=5000
NODE_ENV=development
DATABASE_URL=sqlite:./database.sqlite
JWT_SECRET=tu_secreto_jwt_super_seguro_aqui
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000/api
```

---

## 📱 Responsive Design

- ✅ Desktop (1200px+)
- ✅ Tablet (768px - 1199px)
- ✅ Mobile (< 768px)

---

## 🐛 Solución de Problemas

### El backend no inicia
```bash
# Borra node_modules y reinstala
cd backend
rm -r node_modules
npm install
npm start
```

### El frontend no se conecta
- Verifica que el backend esté corriendo en puerto 5000
- Revisa la variable REACT_APP_API_URL en frontend/.env

### Base de datos corrupta
```bash
# Borra la BD y se crea nueva
rm backend/database.sqlite
npm start
```

---

## 📚 Próximas Mejoras

- [ ] Agregar autenticación con Google/Facebook
- [ ] Sistema de calificaciones
- [ ] Chat en tiempo real
- [ ] Notificaciones por email
- [ ] Integración con pasarela de pago real
- [ ] Galería de imágenes
- [ ] Sistema de favoritos
- [ ] Búsqueda avanzada

---

## 🤝 Soporte

¿Problemas? Revisa los logs en la consola del navegador y terminal.
