# 📋 Datos de Prueba - GEO LOTES

Aquí hay datos que puedes usar para probar la aplicación rápidamente.

## 🔐 Cuentas de Prueba

### Inmobiliaria 1
```
Email: inmobiliaria1@test.com
Contraseña: 123456
Nombre Empresa: GEO INMOBILIARIA
```

### Inmobiliaria 2
```
Email: inmobiliaria2@test.com
Contraseña: 123456
Nombre Empresa: LOTES PREMIUM
```

## 🏘️ Lotes de Prueba

Copia estos datos cuando crees un lote:

### Lote A-101
```
Nombre: Lote A-101
Descripción: Lote en zona residencial, vista a la ciudad
Precio: 45000
Tamaño: 500
Ubicación: Calle Principal 123, Centro
Latitud: -0.22
Longitud: -78.50
Imagen: https://via.placeholder.com/400x300?text=Lote+A-101
```

### Lote B-205
```
Nombre: Lote B-205
Descripción: Lote en zona comercial, cerca del centro
Precio: 65000
Tamaño: 750
Ubicación: Avenida Principal 456, Comercial
Latitud: -0.215
Longitud: -78.495
Imagen: https://via.placeholder.com/400x300?text=Lote+B-205
```

### Lote C-310
```
Nombre: Lote C-310
Descripción: Lote premium en zona ejecutiva
Precio: 120000
Tamaño: 1200
Ubicación: Urbanización Exclusiva, Sector 7
Latitud: -0.225
Longitud: -78.505
Imagen: https://via.placeholder.com/400x300?text=Lote+C-310
```

### Lote D-404
```
Nombre: Lote D-404
Descripción: Lote para inversión
Precio: 35000
Tamaño: 400
Ubicación: Zona de Desarrollo, Norte
Latitud: -0.210
Longitud: -78.500
Imagen: https://via.placeholder.com/400x300?text=Lote+D-404
```

### Lote E-501
```
Nombre: Lote E-501
Descripción: Lote amplio con servicios
Precio: 95000
Tamaño: 1000
Ubicación: Sector Residencial Elite, Centro
Latitud: -0.220
Longitud: -78.485
Imagen: https://via.placeholder.com/400x300?text=Lote+E-501
```

## 👤 Datos Cliente para Reservas

### Cliente 1
```
Nombre: Juan Pérez
Email: juan@gmail.com
Teléfono: +1-590-1234567
```

### Cliente 2
```
Nombre: María García
Email: maria@gmail.com
Teléfono: +1-590-9876543
```

### Cliente 3
```
Nombre: Carlos López
Email: carlos@gmail.com
Teléfono: +1-590-5555555
```

## 🗺️ Coordenadas Geocalizadas

Centro de la ciudad (-0.22, -78.50):

```
Área 1 (Residencial Norte)
  Latitud: -0.210 a -0.215
  Longitud: -78.495 a -78.500

Área 2 (Centro) 
  Latitud: -0.215 a -0.225
  Longitud: -78.490 a -78.510

Área 3 (Comercial)
  Latitud: -0.220 a -0.230
  Longitud: -78.485 a -78.505

Área 4 (Residencial Sur)
  Latitud: -0.225 a -0.235
  Longitud: -78.495 a -78.510
```

## 🧪 Casos de Prueba

### Caso 1: Usuario Público
```
1. Accede a http://localhost:3000
2. Ve el landing page
3. Click "Explorar Mapa"
4. Filtra por estado: "disponible"
5. Click en un lote
6. Click "Reservar"
7. Rellena datos de cliente
8. Realiza "pago" simulado
9. Ver confirmación
```

### Caso 2: Inmobiliaria Nueva
```
1. Click "Registrarse"
2. Rellena datos:
   - Empresa: "Mi Inmobiliaria"
   - Email: nuevo@test.com
   - Contraseña: 123456
3. Se loguea automáticamente
4. Ver Dashboard
5. Click "Nuevo Lote"
6. Rellena datos de los lotes arriba
7. Crear múltiples lotes
8. Ver estadísticas actualizadas
9. Editar un lote
10. Eliminar un lote (con confirmación)
```

### Caso 3: Reservas
```
1. Login como inmobiliaria
2. Crear algunos lotes
3. Logout (o abrir en incógnito)
4. Ir a mapa
5. Reservar 2 lotes
6. Ver que estado cambia a "reservado"
7. Ver que color cambia a amarillo
```

### Caso 4: Filtros
```
1. Ir a mapa
2. Filtro por estado "disponible" → Solo verde
3. Filtro por estado "reservado" → Solo amarillo
4. Filtro por estado "vendido" → Solo rojo
5. Filtro por precio: 40000-70000
6. Filtro por tamaño: 500+
7. Combinar filtros
```

## 🔍 Búsqueda de Errores (QA)

### Pruebas de Validación
```
☐ Registro sin email → Error
☐ Registro con email duplicado → Error
☐ Password < 6 caracteres → Error
☐ Passwords no coinciden → Error
☐ Login con email no registrado → Error
☐ Login con contraseña incorrecta → Error
☐ Crear lote sin nombre → Error
☐ Crear lote sin precio → Error
☐ Filtros con valores negativos → Ignorar
```

### Pruebas de Funcionalidad
```
☐ Crear lote aparece en tabla
☐ Editar lote actualiza datos
☐ Eliminar lote desaparece de tabla
☐ Lote aparece 2 segundos después en mapa
☐ Filtros funcionan en tiempo real
☐ Logout borra token
☐ Acceso a /dashboard sin login redirige
☐ Reserva sin estar logueado funciona
☐ Estados de lote cambian correctamente
```

### Pruebas Responsivas
```
☐ Desktop (1920px) - Todo visible
☐ Laptop (1366px) - Ajustes menores
☐ Tablet (768px) - Sidebar en hamburguesa
☐ Mobile (375px) - Optimizado
☐ Mapa se adapta en mobile
☐ Tabla visible en horizontal scroll
```

## 📊 Monitoreo

### Logs Backend
```
Ver en consola del servidor:
- GET /api/lotes
- POST /api/lotes
- PUT /api/lotes/[id]
- DELETE /api/lotes/[id]
- POST /api/auth/registro
- POST /api/auth/login
```

### Logs Frontend
```
Ver en consola del navegador (F12):
- Requests a API
- Errores de componentes
- Estado de Redux/localStorage
- Eventos del usuario
```

### Base de Datos
```
Ver archivo: backend/database.sqlite
Usar: SQLite Browser o similar
Tablas:
- users (usuarios inmobiliarias)
- lotes (propiedades)
- reservas (compras)
```

## 🎯 Performance

### Tiempos Esperados
```
Landing Page: 0.5s
Mapa: 1-2s (primera carga)
Detalle Lote: 0.3s
Crear Lote: 0.5s
Login: 1s
Filtros: 0.2s (tiempo real)
```

### Límites
```
Max Lotes en Mapa: 1000 (antes de lag)
Max Filtros: 4 simultáneos
Max Búsqueda: 10000 resultados
Timeout API: 30s
```

---

## 💡 Tips para Pruebas

1. **Abre dos navegadores** - Uno como cliente, otro como admin
2. **Abre DevTools** - Monitorea network y console
3. **Prueba en incógnito** - Para limpiar localStorage
4. **Usa extensión de API** - Postman, Insomnia
5. **Haz screenshots** - Documenta qué funciona

---

## 🐛 Bugs Reportados

(Actualizar con bugs encontrados)

```
[ ] Bug #1 - Descripción
[ ] Bug #2 - Descripción
[ ] Bug #3 - Descripción
```

---

## ✅ Checklist Pre-Producción

- [ ] Todos los casos de uso funcionan
- [ ] No hay console errors JavaScript
- [ ] No hay CORS errors
- [ ] Validaciones funcionan
- [ ] Responsive en mobile works
- [ ] Logout/Login fluido
- [ ] CRUD completo en dashboard
- [ ] Mapa carga correctamente
- [ ] Filtros funcionan
- [ ] Performance es bueno

---

**¡Listo para probar!** 🎉
