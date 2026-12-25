CREATE TABLE IF NOT EXISTS rescates (
    id SERIAL PRIMARY KEY,
    nombre_animal VARCHAR(100),
    especie VARCHAR(50) NOT NULL,
    raza VARCHAR(100),
    ubicacion VARCHAR(200) NOT NULL,
    descripcion TEXT NOT NULL,
    fecha_rescate DATE NOT NULL DEFAULT CURRENT_DATE,
    estado VARCHAR(30) NOT NULL DEFAULT 'Pendiente',
    responsable VARCHAR(100),
    CONSTRAINT validar_estado CHECK (
        estado IN (
            'Pendiente',
            'En proceso',
            'Rescatado',
            'Adoptado'
        )
    )
);
