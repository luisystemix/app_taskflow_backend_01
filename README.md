# TaskFlow API

API REST para la gestión de tareas, desarrollada como proyecto educativo con **Express 5**, **TypeScript 6** y **PostgreSQL**.

## Estado del proyecto

Proyecto en etapa inicial — *scaffolding* base funcional listo para comenzar a desarrollar la lógica de negocio.

## Stack tecnológico

| Tecnología   | Versión |
|--------------|---------|
| Node.js      | 22+     |
| Express      | ^5.2.1  |
| TypeScript   | ^6.0.3  |
| PostgreSQL   | 16+     |
| pg (driver)  | ^8.22.0 |

## Lo implementado hasta ahora

### Servidor Express 5
- Configuración base con `cors`, `express.json()` y `express.urlencoded()`.
- Manejo de errores 404 con respuesta JSON.
- Puerto configurable vía `PORT` en `.env` (default: 3000).

### Conexión a PostgreSQL
- Pool de conexiones usando `pg` con `DATABASE_URL` desde variables de entorno.
- Verificación inmediata de conexión al iniciar la aplicación.
- Sin ORM — consultas SQL directas.

### Endpoints

| Método | Ruta       | Descripción                          |
|--------|------------|--------------------------------------|
| GET    | `/`        | Información del proyecto             |
| GET    | `/health`  | Health check con estado de la BD     |
| *      | `*`        | 404 — Ruta no encontrada             |

### Endpoint `/health`
Verifica que el servidor y la base de datos estén operativos:
```json
{
  "status": "ok",
  "message": "TaskFlow API funcionando correctamente",
  "database": {
    "status": "connected",
    "queryTimestamp": "2026-06-26T..."
  },
  "environment": "development"
}
```

### Estructura del proyecto

```
taskflow-api/
├── src/
│   ├── index.ts              # Punto de entrada
│   ├── config/
│   │   └── database.ts       # Pool de conexión a PostgreSQL
│   └── routes/
│       └── health.ts         # Ruta de health check
├── .env                      # Variables de entorno
├── .env.example              # Template de variables de entorno
├── AGENTS.md                 # Instrucciones para asistentes IA
├── package.json
├── tsconfig.json
└── README.md
```

### Scripts disponibles

| Comando           | Acción                                    |
|-------------------|-------------------------------------------|
| `npm run dev`     | Dev server con hot-reload (sin typecheck) |
| `npm run build`   | Compilación TypeScript → `dist/`          |
| `npm start`       | Ejecutar `dist/index.js` compilado        |
| `npm test`        | Placeholder (pendiente de implementar)    |

## Pendiente por implementar

- [ ] Modelos de datos (usuarios, tareas, proyectos, etc.)
- [ ] Definición de esquema y tablas en PostgreSQL
- [ ] Controladores y servicios
- [ ] Rutas de negocio (CRUD de tareas, autenticación, etc.)
- [ ] Middleware de manejo de errores
- [ ] Pruebas automatizadas
- [ ] Linter y formateador

## Requisitos

- Node.js 22+
- PostgreSQL 16+ corriendo localmente
- Base de datos `task_flow_backend` creada en PostgreSQL

## Configuración

1. Clonar el repositorio
2. Copiar `.env.example` a `.env` y ajustar credenciales
3. Ejecutar `npm install`
4. Asegurarse de que PostgreSQL esté corriendo
5. `npm run dev` para iniciar en desarrollo

## Notas

- Los comentarios en el código están en español (proyecto educativo).
- `cors()` está registrado dos veces en `src/index.ts` (*bug conocido*, inofensivo).
- `dotenv.config()` se llama tanto en `index.ts` como en `config/database.ts` (redundancia intencional).
