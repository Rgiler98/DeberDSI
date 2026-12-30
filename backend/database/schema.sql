CREATE TABLE IF NOT EXISTS public.rescates (
    id SERIAL PRIMARY KEY,
    titulo VARCHAR(100) NOT NULL,
    descripcion TEXT NOT NULL,
    categoria VARCHAR(50) NOT NULL,
    urgencia VARCHAR(10) NOT NULL DEFAULT 'Media',
    estado VARCHAR(30) NOT NULL DEFAULT 'Rescatado',
    raza VARCHAR(100),
    ubicacion VARCHAR(200),
    responsable VARCHAR(100),
    fecha_rescate DATE NOT NULL DEFAULT CURRENT_DATE,

    CONSTRAINT validar_categoria
        CHECK (categoria IN ('Perro', 'Gato', 'Silvestre')),

    CONSTRAINT validar_urgencia
        CHECK (urgencia IN ('Alta', 'Media', 'Baja')),

    CONSTRAINT validar_estado
        CHECK (estado IN (
            'Rescatado',
            'En Tratamiento',
            'En Adopción',
            'Adoptado'
        ))
);
