#sistema de control de rescate y adopcion animal
# DeberDSI


## Actividad: diseño responsivo (Unidad 3)

Se integró una hoja de estilos en las tres páginas del sistema y se aplicó diseño fluido
para que se vean bien en celular, tablet y escritorio. Rama: feature/responsive-layout.

## Archivos
- index.html: Dashboard con el resumen del refugio
- reportar.html: formulario para reportar un animal rescatado
- rescates.html: tabla de casos registrados
- style.css: hoja de estilos compartida por las tres páginas

## Técnicas utilizadas
Flexbox, CSS Grid y Media Queries (768 px y 1024 px), con la metaetiqueta
viewport en las tres páginas.

## Cómo ver el proyecto
Abrir index.html en el navegador.

## Actividad #8 - Desarrollo del Backend y Base de Datos

### Descripcion

Desarrollo de una API REST para el Sistema de Control de Rescate y Adopcion Animal, que permite registrar, consultar, actualizar y eliminar casos de rescate.

### Tecnologias utilizadas

- Node.js
- Express.js
- PostgreSQL 14
- DBeaver
- dotenv
- Helmet
- CORS
- Git y GitHub
- cURL

### Configuracion del proyecto

1. Ingresar a la carpeta backend.
2. Ejecutar npm install.
3. Crear la base de datos rescate_animal en PostgreSQL.
4. Ejecutar database/schema.sql en la base de datos creada.
5. Copiar .env.example como .env.
6. Configurar las variables de entorno.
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

Las credenciales reales se almacenan en el archivo .env, excluido del repositorio mediante .gitignore.

### Endpoints de la API REST

| Metodo | Ruta | Funcion |
|---|---|---|
| GET | /api/rescates | Consultar todos los rescates |
| GET | /api/rescates/:id | Consultar un rescate |
| POST | /api/rescates | Registrar un rescate |
| PUT | /api/rescates/:id | Actualizar un rescate |
| DELETE | /api/rescates/:id | Eliminar un rescate |

### Arquitectura del Backend

- config: conexion con PostgreSQL.
- models: consultas y operaciones de base de datos.
- controllers: logica y validacion de solicitudes.
- routes: definicion de endpoints REST.
- database: estructura SQL de la base de datos.
- server.js: archivo principal del servidor.

### Pruebas realizadas

Se realizaron pruebas mediante cURL, obteniendo respuestas exitosas en las operaciones GET, POST, PUT y DELETE. Tambien se verifico la respuesta 404 al consultar un registro eliminado.

### Seguridad

Se implementaron consultas parametrizadas, variables de entorno, validaciones basicas y cabeceras de seguridad mediante Helmet.

El servidor funciona localmente. Para un despliegue en produccion se requiere incorporar autenticacion, autorizacion y restricciones adicionales de CORS.

### Rama de desarrollo

feature/backend-api

