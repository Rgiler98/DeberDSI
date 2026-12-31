#sistema de control de rescate y adopcion animal
# DeberDSI


## Actividad: diseÃ±o responsivo (Unidad 3)

Se integrÃ³ una hoja de estilos en las tres pÃ¡ginas del sistema y se aplicÃ³ diseÃ±o fluido
para que se vean bien en celular, tablet y escritorio. Rama: feature/responsive-layout.

## Archivos
- index.html: Dashboard con el resumen del refugio
- reportar.html: formulario para reportar un animal rescatado
- rescates.html: tabla de casos registrados
- style.css: hoja de estilos compartida por las tres pÃ¡ginas

## TÃ©cnicas utilizadas
Flexbox, CSS Grid y Media Queries (768 px y 1024 px), con la metaetiqueta
viewport en las tres pÃ¡ginas.

## CÃ³mo ver el proyecto
Abrir index.html en el navegador.

## Actividad #8 - Desarrollo del Backend y Base de Datos

### Descripción

API REST del Sistema de Control de Rescate Animal desarrollada con Node.js, Express y PostgreSQL 14, conforme a la guía de la Unidad 4.

### Tecnologías

- Node.js y Express.js
- PostgreSQL 14 y DBeaver
- Postman
- dotenv, pg, cors y helmet
- Git y GitHub

### Estructura de la tabla rescates

| Campo | Descripción |
|---|---|
| id | Identificador único |
| titulo | Título del caso de rescate |
| descripcion | Detalles del caso |
| categoria | Perro, Gato o Silvestre |
| urgencia | Alta, Media o Baja |
| estado | Rescatado, En Tratamiento, En Adopción o Adoptado |

Se mantienen como campos adicionales raza, ubicacion, responsable y fecha_rescate.

### Configuración

1. Ingresar a la carpeta backend.
2. Ejecutar npm install.
3. Crear la base de datos rescate_animal en PostgreSQL.
4. Ejecutar database/schema.sql en la nueva base de datos.
5. Copiar .env.example como .env.
6. Configurar las credenciales locales.
7. Ejecutar npm start.

### Variables de entorno

| Variable | Valor de ejemplo |
|---|---|
| PORT | 3000 |
| DB_HOST | localhost |
| DB_PORT | 5432 |
| DB_NAME | rescate_animal |
| DB_USER | postgres |
| DB_PASSWORD | Contraseña local de PostgreSQL |

Las credenciales reales no se publican en GitHub.

### Endpoints REST y pruebas en Postman

| Método | Ruta | Resultado |
|---|---|---|
| GET | /api/rescates | 200 OK |
| GET | /api/rescates/:id | 200 OK |
| POST | /api/rescates | 201 Created |
| PUT | /api/rescates/:id | 200 OK |
| DELETE | /api/rescates/:id | 200 OK |

También se comprobó la respuesta 404 Not Found al consultar un registro eliminado.

### Arquitectura

- config: conexión a PostgreSQL.
- models: operaciones CRUD y consultas parametrizadas.
- controllers: lógica y validaciones.
- routes: endpoints REST.
- database: estructura SQL.
- server.js: archivo principal del servidor.

### Seguridad

Se utilizan consultas parametrizadas, validación de datos, Helmet, CORS y variables de entorno. El servidor está configurado para pruebas locales.

### Rama de desarrollo

feature/backend-api




## Evidencias de la Actividad #8

- [Base de datos actualizada](docs/evidencias-actividad8/01-base-datos.webp)
- [GET - Consultar todos](docs/evidencias-actividad8/02-get-todos.webp)
- [GET - Consultar por ID](docs/evidencias-actividad8/03-get-id.webp)
- [POST - Registrar rescate](docs/evidencias-actividad8/04-post.webp)
- [PUT - Actualizar rescate](docs/evidencias-actividad8/05-put.webp)
- [DELETE - Eliminar rescate](docs/evidencias-actividad8/06-delete.webp)
- [Verificación 404](docs/evidencias-actividad8/07-verificacion-404.webp)

### Evidencia de Postman

![Prueba POST exitosa](docs/evidencias-actividad8/04-post.webp)


## Actividad 9 - Integración Full Stack y Despliegue

### Descripción

Sistema web para el control de rescate y adopción animal, desarrollado mediante una arquitectura Full Stack.

### Tecnologías utilizadas

- Frontend: Angular, TypeScript, HTML y CSS.
- Backend: Node.js y Express.
- Base de datos: PostgreSQL.
- Comunicación: API REST y peticiones HTTP asíncronas.
- Control de versiones: Git y GitHub.
- Despliegue: Render.

### Funcionalidades

- Dashboard con estadísticas de rescates.
- Registro de nuevos animales.
- Consulta de casos registrados.
- Edición y eliminación de registros.
- Validación de formularios.
- Diseño adaptable a dispositivos móviles.

### Despliegue en la nube

- Aplicación: https://rescate-animal-web.onrender.com
- API REST: https://rescate-animal-api-tsta.onrender.com/api/rescates
- Base de datos: PostgreSQL en Render mediante conexión interna.

### Pruebas realizadas

| Operación | Método HTTP | Resultado |
|---|---|---|
| Registrar | POST | Exitoso |
| Consultar | GET | Exitoso |
| Actualizar | PUT | Exitoso |
| Eliminar | DELETE | Exitoso |

Las operaciones CRUD fueron comprobadas en el entorno local y en la nube.

### Seguridad y alcance

Las credenciales de conexión se administran mediante variables de entorno y no se publican en GitHub.

El sistema es una demostración académica sin autenticación. Se utiliza información ficticia.

El alojamiento gratuito puede presentar demoras por inactividad y la base de datos tiene una vigencia de 30 días.

### Autor

Rodolfo Giler
Universidad Técnica de Manabí
Carrera de Tecnologías de la Información
