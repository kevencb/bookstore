# BookStore

Aplicación web de gestión y catálogo de libros desarrollada con Angular 21. Permite a los usuarios explorar el catálogo, guardar libros en su lista de deseos y, a los administradores, gestionar el inventario completo.

## Tecnologías

- **Frontend:** Angular 21 (standalone components, Signals, new control flow)
- **Estilos:** SCSS con nomenclatura BEM
- **Backend:** Node.js + Express + MongoDB (API REST desplegada en Render)
- **Autenticación:** JWT almacenado en `localStorage`

## Requisitos previos

- Node.js 18+
- Angular CLI 17+

## Instalación

```bash
npm install
```

## Ejecución en desarrollo

```bash
npm start
```

La aplicación estará disponible en `http://localhost:4200`.

## API

La API REST está desplegada en:

```
https://gestor-libros-bc9g.onrender.com/api
```

> El servidor usa el plan gratuito de Render. Si lleva tiempo inactivo, la primera petición puede tardar unos segundos mientras arranca.

### Endpoints principales

| Método | Ruta | Descripción | Auth |
|--------|------|-------------|------|
| POST | `/api/auth/register` | Registrar usuario | — |
| POST | `/api/auth/login` | Iniciar sesión | — |
| GET | `/api/books` | Listar todos los libros | — |
| GET | `/api/books/:id` | Detalle de un libro | — |
| GET | `/api/books/recommended` | Libros recomendados | — |
| POST | `/api/books` | Crear libro | Admin |
| PUT | `/api/books/:id` | Actualizar libro | Admin |
| DELETE | `/api/books/:id` | Eliminar libro | Admin |

## Estructura del proyecto

```
src/app/
├── core/
│   ├── models/          # Interfaces TypeScript (Book, User)
│   ├── services/        # AuthService, BookService, WishlistService
│   ├── interceptors/    # authInterceptor — adjunta JWT a cada petición
│   └── guards/          # authGuard, adminGuard
├── shared/
│   └── components/
│       └── book-card/   # Tarjeta reutilizable de libro
├── components/
│   └── header/          # Navegación principal con menú hamburguesa en mobile
└── pages/
    ├── login/
    ├── register/
    ├── catalog/         # Catálogo con búsqueda, filtro por género y paginación
    ├── book-detail/     # Detalle del libro y botón de lista de deseos
    ├── wishlist/        # Lista de deseos del usuario
    ├── admin/           # Panel CRUD de libros (solo admin)
    └── not-found/       # Página 404
```

## Funcionalidades

### Usuarios no autenticados
- Explorar el catálogo completo con búsqueda y filtro por género
- Ver el detalle de cada libro
- Registrarse e iniciar sesión

### Usuarios autenticados
- Todo lo anterior
- Guardar y gestionar su lista de deseos personal (guardada en `localStorage` por usuario)

### Administradores
- Todo lo anterior
- Panel de administración con tabla de libros
- Crear, editar y eliminar libros
- Vista en cards responsive en dispositivos móviles

## Roles de usuario

| Rol | Acceso |
|-----|--------|
| `user` | Catálogo, detalle, lista de deseos |
| `admin` | Todo lo anterior + panel de administración |

> Para acceder al panel de administración el usuario debe tener `role: "admin"` en la base de datos. Tras cambiar el rol es necesario cerrar sesión e iniciarla de nuevo para obtener un token actualizado.

## Lista de deseos

La lista de deseos se gestiona en el frontend mediante `localStorage`. Cada usuario tiene su propia clave (`bookstore_wishlist_<userId>`), por lo que las listas son independientes entre usuarios del mismo dispositivo.

## Responsive

| Breakpoint | Comportamiento |
|------------|----------------|
| > 768px | Vista desktop completa |
| <= 768px | Menú hamburguesa, grid adaptado |
| <= 600px | Catálogo en 2 columnas, filtros apilados, tabla admin en cards |
